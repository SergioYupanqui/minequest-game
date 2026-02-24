import { GAME_CONFIG } from "@/data/gameConfig";
import { useGameStore, type GameConfig, type MiningPerception, type MissionPlaceId, type Sex, type User } from "@/store/gameStore";

const TRIVIA_CORRECT_INDEX: Record<string, 0 | 1 | 2 | 3> = {
  q1: 1,
  q2: 1,
  q3: 0,
  q4: 1
};

function makeId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) return crypto.randomUUID();
  return `${Date.now().toString(16)}_${Math.random().toString(16).slice(2)}`;
}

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

function makePlaceholderAvatarDataUrl(params: { name: string; seed: string }) {
  const initial = (params.name || "?").trim().slice(0, 1).toUpperCase() || "?";
  const hue = hashHue(params.seed);
  const hue2 = (hue + 42) % 360;
  const text = escapeSvgText(initial);
  const svg = `<?xml version="1.0" encoding="UTF-8"?>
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
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function getCfg(): GameConfig {
  return useGameStore.getState().config ?? GAME_CONFIG;
}

function getUserOrThrow(userId: string): User {
  const user = useGameStore.getState().user;
  if (!user || user.id !== userId) throw new Error("Usuario no encontrado. Vuelve a registrarte.");
  return user;
}

export async function fetchConfig(): Promise<GameConfig> {
  return getCfg();
}

export async function registerUser(params: {
  name: string;
  age: number;
  sex: Sex;
  occupation: string;
  miningPerception: MiningPerception;
  region: string;
  photoBlob?: Blob;
}) {
  const cfg = getCfg();

  const id = makeId();
  const avatarImageUrl = makePlaceholderAvatarDataUrl({ name: params.name, seed: id });
  const desiredRegion = params.region.trim() || cfg.ancash.region;
  const region = cfg.regions.includes(desiredRegion) ? desiredRegion : desiredRegion;
  return {
    ok: true as const,
    user: {
      id,
      name: params.name.trim(),
      age: params.age,
      sex: params.sex,
      occupation: params.occupation,
      miningPerception: params.miningPerception,
      region,
      originalImageUrl: "",
      avatarImageUrl,
      score: 0,
      level: 1,
      completedMissions: [] as MissionPlaceId[],
      triviaAnswers: []
    }
  };
}

export async function refreshAvatar(userId: string) {
  const user = getUserOrThrow(userId);
  const next = makePlaceholderAvatarDataUrl({ name: user.name, seed: `${user.id}_${Date.now()}` });
  return { ok: true as const, avatarImageUrl: next };
}

export async function generateAvatarWithOpenAI(params: { photoBlob: Blob; name: string }) {
  void params;
  throw new Error("Generación de avatar desactivada.");
}

/*
export async function generateAvatarWithOpenAI(params: { photoBlob: Blob; name: string }) {
  const fd = new FormData();
  fd.set("name", params.name);
  fd.set("photo", params.photoBlob, "photo.jpg");

  const res = await fetch("/api/avatar", { method: "POST", body: fd });
  const text = await res.text();
  if (!res.ok) throw new Error(text || "No se pudo generar el avatar con OpenAI.");
  const data = JSON.parse(text) as { ok?: true; avatarImageUrl?: string };
  if (!data?.ok || typeof data.avatarImageUrl !== "string") {
    throw new Error("Respuesta inválida generando el avatar.");
  }
  return { ok: true as const, avatarImageUrl: data.avatarImageUrl };
}
*/

export async function fetchUser(userId: string) {
  const user = getUserOrThrow(userId);
  return { ok: true as const, user };
}

export async function validateMission(params: {
  userId: string;
  missionId: string;
  declaredPlaceId: string;
  photoBlob: Blob;
}) {
  const user = getUserOrThrow(params.userId);
  const cfg = getCfg();
  const missionId = params.missionId as MissionPlaceId;
  const mission = cfg.missions.find((m) => m.id === missionId);
  if (!mission) throw new Error("Misión no encontrada.");

  if (user.completedMissions.includes(missionId)) {
    return {
      ok: true as const,
      success: true as const,
      alreadyCompleted: true as const,
      message: "Misión ya completada.",
      score: user.score,
      level: user.level,
      completedMissions: user.completedMissions
    };
  }

  const isMatch = params.declaredPlaceId === params.missionId;
  const confidence = Number((isMatch ? 0.78 + Math.random() * 0.2 : 0.22 + Math.random() * 0.35).toFixed(2));

  if (!isMatch) {
    return {
      ok: true as const,
      success: false as const,
      message: "No se detecta el lugar correcto. Intenta nuevamente.",
      confidence
    };
  }

  const completedMissions = [...user.completedMissions, missionId];
  const score = user.score + mission.rewardPoints;
  const level = Math.max(user.level, completedMissions.length >= cfg.missions.length ? 2 : user.level);
  const message = `Correcto. Validaste la obra: ${mission.name}.`;

  return {
    ok: true as const,
    success: true as const,
    message,
    pointsAwarded: mission.rewardPoints,
    score,
    level,
    completedMissions,
    confidence
  };
}

export async function answerTrivia(params: { userId: string; questionId: string; selectedIndex: number }) {
  const user = getUserOrThrow(params.userId);
  const cfg = getCfg();

  const q = cfg.trivia.find((qq) => qq.id === params.questionId);
  if (!q) throw new Error("Pregunta no encontrada.");

  const correctIndex = TRIVIA_CORRECT_INDEX[params.questionId];
  if (typeof correctIndex !== "number") throw new Error("Pregunta sin respuesta configurada.");

  const already = user.triviaAnswers.find((a) => a.questionId === params.questionId);
  if (already) {
    return {
      ok: true as const,
      isCorrect: already.isCorrect,
      correctIndex,
      pointsAwarded: 0,
      score: user.score,
      level: user.level,
      triviaAnswers: user.triviaAnswers
    };
  }

  const isCorrect = params.selectedIndex === correctIndex;
  const pointsAwarded = isCorrect ? 50 : 0;
  const score = user.score + pointsAwarded;
  const triviaAnswers = [...user.triviaAnswers, { questionId: params.questionId, selectedIndex: params.selectedIndex, isCorrect }];
  const level = Math.max(user.level, triviaAnswers.length >= cfg.trivia.length ? 3 : user.level);

  return {
    ok: true as const,
    isCorrect,
    correctIndex,
    pointsAwarded,
    score,
    level,
    triviaAnswers
  };
}

export function absoluteUploadUrl(src: string) {
  if (!src) return "";
  if (/^data:/i.test(src)) return src;
  if (/^https?:\/\//i.test(src)) return src;
  return src;
}

export type FeedbackItem = {
  id: string;
  userId: string;
  topic: string;
  rating: number;
  comment: string;
  recommendation: string;
  idea: string;
  photoUrl: string;
  createdAt: string;
};

function feedbackKey(userId: string) {
  return `minequest_feedback_${userId}`;
}

export async function fetchFeedback(userId: string): Promise<FeedbackItem[]> {
  const raw = localStorage.getItem(feedbackKey(userId));
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw) as FeedbackItem[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function submitFeedback(params: {
  userId: string;
  topic: string;
  rating: number;
  comment: string;
  recommendation: string;
  idea: string;
  photoBlob: Blob | null;
}) {
  const item: FeedbackItem = {
    id: makeId(),
    userId: params.userId,
    topic: params.topic,
    rating: params.rating,
    comment: params.comment,
    recommendation: params.recommendation,
    idea: params.idea,
    photoUrl: "",
    createdAt: new Date().toISOString()
  };
  const existing = await fetchFeedback(params.userId);
  const next = [item, ...existing].slice(0, 50);
  localStorage.setItem(feedbackKey(params.userId), JSON.stringify(next));
  return { ok: true as const, item };
}

