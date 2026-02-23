import { Router } from "express";
import multer from "multer";
import path from "node:path";
import { z } from "zod";
import mongoose from "mongoose";
import { REGIONS, ANCASH_INFO, MISSIONS, TRIVIA, type MissionPlaceId } from "../data/config.js";
import { UserModel } from "../models/User.js";
import { FeedbackModel } from "../models/Feedback.js";
import { saveUpload, readUpload } from "../utils/storage.js";
import { validateLocationImage } from "../services/aiMock.js";
import { transformImageToAvatar } from "../services/avatar.js";
import { env } from "../config/env.js";

const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 10 * 1024 * 1024 } });

function normalizeRegion(input: string) {
  return input
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

const ANCASH_NORMALIZED = "ancash";

export const apiRouter = Router();

function escapeSvgText(input: string) {
  return input.replace(/[&<>"]/g, (ch) => {
    if (ch === "&") return "&amp;";
    if (ch === "<") return "&lt;";
    if (ch === ">") return "&gt;";
    return "&quot;";
  });
}

function hashHue(seed: string) {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
  return h % 360;
}

function makePlaceholderAvatarSvg(params: { name: string; seed: string }) {
  const initial = (params.name || "?").trim().slice(0, 1).toUpperCase() || "?";
  const hue = hashHue(params.seed);
  const hue2 = (hue + 42) % 360;
  const text = escapeSvgText(initial);
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 256 256" role="img" aria-label="Avatar">
  <defs>
    <linearGradient id="g" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stop-color="hsl(${hue} 85% 55%)"/>
      <stop offset="1" stop-color="hsl(${hue2} 85% 55%)"/>
    </linearGradient>
    <filter id="s" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="10" stdDeviation="12" flood-color="rgba(11,31,59,0.25)"/>
    </filter>
  </defs>
  <rect x="18" y="18" width="220" height="220" rx="54" fill="url(#g)" filter="url(#s)"/>
  <circle cx="84" cy="94" r="18" fill="rgba(255,255,255,0.22)"/>
  <circle cx="104" cy="76" r="10" fill="rgba(255,255,255,0.18)"/>
  <text x="128" y="164" text-anchor="middle" font-family="ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial"
        font-size="120" font-weight="900" fill="rgba(255,255,255,0.92)">${text}</text>
</svg>`;
}

apiRouter.get("/health", (_req, res) => {
  res.json({ ok: true });
});

apiRouter.get("/config", (_req, res) => {
  res.json({
    regions: REGIONS,
    ancash: ANCASH_INFO,
    missions: MISSIONS,
    trivia: TRIVIA.map((q) => ({ id: q.id, prompt: q.prompt, options: q.options }))
  });
});

apiRouter.post("/register", upload.single("photo"), async (req, res) => {
  const BodySchema = z.object({
    name: z.string().min(1),
    age: z.coerce.number().int().min(5).max(120),
    sex: z.enum(["Masculino", "Femenino", "Otro"]),
    occupation: z.string().min(1),
    miningPerception: z.enum(["Positiva", "Neutral", "Negativa", "No sé"]),
    region: z.string().min(1)
  });

  const parsed = BodySchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ ok: false, error: "invalid_body", details: parsed.error.flatten() });
  }

  if (!req.file) {
    return res.status(400).json({ ok: false, error: "missing_photo" });
  }

  if (normalizeRegion(parsed.data.region) !== ANCASH_NORMALIZED) {
    return res.status(403).json({
      ok: false,
      error: "region_not_available",
      message: "Actualmente el juego está disponible solo para la región Ancash."
    });
  }

  const originalExt = path.extname(req.file.originalname || ".jpg") || ".jpg";
  const originalImageUrl = await saveUpload({
    folder: "original",
    ext: originalExt,
    contentType: req.file.mimetype || "image/jpeg",
    data: req.file.buffer
  });

  const placeholderSvg = makePlaceholderAvatarSvg({ name: parsed.data.name, seed: originalImageUrl });
  const avatarImageUrl = await saveUpload({
    folder: "avatar",
    ext: ".svg",
    contentType: "image/svg+xml; charset=utf-8",
    data: placeholderSvg
  });

  const user = await UserModel.create({
    ...parsed.data,
    region: "Áncash",
    originalImageUrl,
    avatarImageUrl,
    score: 0,
    level: 1,
    completedMissions: [],
    triviaAnswers: []
  });

  // Generate the final avatar asynchronously (do not block gameplay).
  const inputBuffer = Buffer.from(req.file.buffer);
  const mimeType = req.file.mimetype;
  void (async () => {
    if (!env.OPENAI_API_KEY) return;
    try {
      const out = await transformImageToAvatar({ inputBuffer, sizePx: 256, mimeType });
      const finalUrl = await saveUpload({
        folder: "avatar",
        ext: out.ext,
        contentType: "image/png",
        data: out.avatarBuffer
      });

      // Only overwrite if the user still has the placeholder.
      const current = await UserModel.findById(user._id);
      if (!current) return;
      if (!/\.svg(\?|#|$)/i.test(String(current.avatarImageUrl || ""))) return;
      current.avatarImageUrl = finalUrl;
      await current.save();
    } catch {
      // Ignore; the user can keep playing with the placeholder avatar.
    }
  })();

  res.json({
    ok: true,
    user: {
      id: String(user._id),
      name: user.name,
      age: user.age,
      sex: user.sex,
      occupation: user.occupation,
      miningPerception: user.miningPerception,
      region: user.region,
      originalImageUrl: user.originalImageUrl,
      avatarImageUrl: user.avatarImageUrl,
      score: user.score,
      level: user.level,
      completedMissions: user.completedMissions,
      triviaAnswers: user.triviaAnswers
    }
  });
});

apiRouter.get("/users/:id", async (req, res) => {
  const id = req.params.id;
  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({ ok: false, error: "invalid_user_id" });
  }

  const user = await UserModel.findById(id).lean();
  if (!user) return res.status(404).json({ ok: false, error: "not_found" });
  res.json({
    ok: true,
    user: {
      id: String(user._id),
      name: user.name,
      age: user.age,
      sex: user.sex,
      occupation: user.occupation,
      miningPerception: user.miningPerception,
      region: user.region,
      originalImageUrl: user.originalImageUrl,
      avatarImageUrl: user.avatarImageUrl,
      score: user.score,
      level: user.level,
      completedMissions: user.completedMissions,
      triviaAnswers: user.triviaAnswers
    }
  });
});

apiRouter.post("/users/:id/avatar/refresh", async (req, res) => {
  const id = req.params.id;
  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({ ok: false, error: "invalid_user_id" });
  }

  if (!env.OPENAI_API_KEY) {
    return res.status(400).json({
      ok: false,
      error: "openai_not_configured",
      message: "OPENAI_API_KEY no está configurada en el backend."
    });
  }

  const user = await UserModel.findById(id);
  if (!user) return res.status(404).json({ ok: false, error: "user_not_found" });

  const originalUrl = String(user.originalImageUrl || "");
  if (!originalUrl) {
    return res.status(400).json({ ok: false, error: "missing_original", message: "No se encontró la foto original del usuario." });
  }

  let inputBuffer: Buffer;
  try {
    inputBuffer = await readUpload(originalUrl);
  } catch {
    return res.status(404).json({ ok: false, error: "original_not_found", message: "No se encontró la foto original en el servidor." });
  }

  let avatarBuffer: Buffer;
  let ext: string;
  try {
    const clean = originalUrl.split("?")[0].split("#")[0];
    const extname = path.extname(clean).toLowerCase();
    const mimeType =
      extname === ".png" ? "image/png" : extname === ".webp" ? "image/webp" : "image/jpeg";
    const out = await transformImageToAvatar({ inputBuffer, sizePx: 256, mimeType });
    avatarBuffer = out.avatarBuffer;
    ext = out.ext;
  } catch (e) {
    return res.status(502).json({
      ok: false,
      error: "avatar_generation_failed",
      message: e instanceof Error ? e.message : "No se pudo generar el avatar con OpenAI."
    });
  }
  const avatarImageUrl = await saveUpload({
    folder: "avatar",
    ext,
    contentType: "image/png",
    data: avatarBuffer
  });

  user.avatarImageUrl = avatarImageUrl;
  await user.save();

  return res.json({
    ok: true,
    avatarImageUrl
  });
});

apiRouter.post("/missions/validate", upload.single("photo"), async (req, res) => {
  const BodySchema = z.object({
    userId: z.string().min(1),
    missionId: z.enum(["plaza", "colegio", "salud", "parque", "municipalidad"]),
    declaredPlaceId: z.enum(["plaza", "colegio", "salud", "parque", "municipalidad"])
  });

  const parsed = BodySchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ ok: false, error: "invalid_body", details: parsed.error.flatten() });
  }
  if (!req.file) {
    return res.status(400).json({ ok: false, error: "missing_photo" });
  }

  const mission = MISSIONS.find((m) => m.id === parsed.data.missionId);
  if (!mission) return res.status(404).json({ ok: false, error: "mission_not_found" });

  const user = await UserModel.findById(parsed.data.userId);
  if (!user) return res.status(404).json({ ok: false, error: "user_not_found" });

  if (user.completedMissions.includes(parsed.data.missionId as MissionPlaceId)) {
    return res.json({
      ok: true,
      success: true,
      alreadyCompleted: true,
      message: "Misión ya completada.",
      score: user.score,
      level: user.level,
      completedMissions: user.completedMissions
    });
  }

  const validation = validateLocationImage({
    expectedPlaceId: parsed.data.missionId,
    declaredPlaceId: parsed.data.declaredPlaceId,
    imageBuffer: req.file.buffer
  });

  const missionExt = path.extname(req.file.originalname || ".jpg") || ".jpg";
  void saveUpload({
    folder: "missions",
    ext: missionExt,
    contentType: req.file.mimetype || "image/jpeg",
    data: req.file.buffer,
    namePrefix: `${parsed.data.userId}_${parsed.data.missionId}_`
  }).catch(() => {
    // Optional: mission evidence storage should not block the flow.
  });

  if (!validation.isMatch) {
    return res.json({
      ok: true,
      success: false,
      message: "No se detecta el lugar correcto. Intenta nuevamente.",
      confidence: validation.confidence
    });
  }

  user.score += mission.rewardPoints;
  user.completedMissions.push(parsed.data.missionId as MissionPlaceId);
  if (user.completedMissions.length >= MISSIONS.length) {
    user.level = Math.max(user.level, 2);
  }
  await user.save();

  const fact = mission.successFact;
  const message = `Correcto. Validaste la obra: ${mission.name}. ${fact.canonUse} (Año: ${fact.yearBuilt}).`;

  return res.json({
    ok: true,
    success: true,
    message,
    pointsAwarded: mission.rewardPoints,
    score: user.score,
    level: user.level,
    completedMissions: user.completedMissions,
    confidence: validation.confidence
  });
});

apiRouter.post("/trivia/answer", async (req, res) => {
  const BodySchema = z.object({
    userId: z.string().min(1),
    questionId: z.string().min(1),
    selectedIndex: z.number().int().min(0).max(3)
  });

  const parsed = BodySchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ ok: false, error: "invalid_body", details: parsed.error.flatten() });
  }

  const user = await UserModel.findById(parsed.data.userId);
  if (!user) return res.status(404).json({ ok: false, error: "user_not_found" });

  const q = TRIVIA.find((qq) => qq.id === parsed.data.questionId);
  if (!q) return res.status(404).json({ ok: false, error: "question_not_found" });

  const already = user.triviaAnswers.find((a) => a.questionId === parsed.data.questionId);
  if (already) {
    return res.json({
      ok: true,
      alreadyAnswered: true,
      isCorrect: already.isCorrect,
      score: user.score,
      level: user.level,
      triviaAnswers: user.triviaAnswers
    });
  }

  const isCorrect = parsed.data.selectedIndex === q.correctIndex;
  if (isCorrect) user.score += 50;
  user.triviaAnswers.push({
    questionId: parsed.data.questionId,
    selectedIndex: parsed.data.selectedIndex,
    isCorrect
  });

  if (user.triviaAnswers.length >= TRIVIA.length) {
    user.level = Math.max(user.level, 3);
  }

  await user.save();

  return res.json({
    ok: true,
    isCorrect,
    correctIndex: q.correctIndex,
    pointsAwarded: isCorrect ? 50 : 0,
    score: user.score,
    level: user.level,
    triviaAnswers: user.triviaAnswers
  });
});

apiRouter.get("/feedback", async (req, res) => {
  const userId = typeof req.query.userId === "string" ? req.query.userId : "";
  if (!userId) return res.status(400).json({ ok: false, error: "missing_userId" });

  const items = await FeedbackModel.find({ userId }).sort({ createdAt: -1 }).limit(50).lean();
  res.json({
    ok: true,
    items: items.map((f) => ({
      id: String(f._id),
      userId: String(f.userId),
      topic: f.topic,
      rating: f.rating,
      comment: f.comment,
      recommendation: f.recommendation,
      idea: f.idea,
      photoUrl: f.photoUrl,
      createdAt: f.createdAt
    }))
  });
});

apiRouter.post("/feedback", upload.single("photo"), async (req, res) => {
  const BodySchema = z.object({
    userId: z.string().min(1),
    topic: z.string().min(2),
    rating: z.coerce.number().int().min(1).max(5),
    comment: z.string().min(2),
    recommendation: z.string().optional().default(""),
    idea: z.string().optional().default("")
  });

  const parsed = BodySchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ ok: false, error: "invalid_body", details: parsed.error.flatten() });
  }

  const user = await UserModel.findById(parsed.data.userId);
  if (!user) return res.status(404).json({ ok: false, error: "user_not_found" });

  let photoUrl = "";
  if (req.file) {
    const photoExt = path.extname(req.file.originalname || ".jpg") || ".jpg";
    photoUrl = await saveUpload({
      folder: "feedback",
      ext: photoExt,
      contentType: req.file.mimetype || "image/jpeg",
      data: req.file.buffer,
      namePrefix: `${parsed.data.userId}_`
    });
  }

  const created = await FeedbackModel.create({
    userId: user._id,
    topic: parsed.data.topic,
    rating: parsed.data.rating,
    comment: parsed.data.comment,
    recommendation: parsed.data.recommendation,
    idea: parsed.data.idea,
    photoUrl
  });

  res.json({
    ok: true,
    item: {
      id: String(created._id),
      userId: String(created.userId),
      topic: created.topic,
      rating: created.rating,
      comment: created.comment,
      recommendation: created.recommendation,
      idea: created.idea,
      photoUrl: created.photoUrl,
      createdAt: created.createdAt
    }
  });
});

