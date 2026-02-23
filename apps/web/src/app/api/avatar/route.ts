export const runtime = "nodejs";

import OpenAI from "openai";
import { toFile } from "openai/uploads";
import sharp from "sharp";

type ImagesB64Response = {
  data?: Array<{ b64_json?: string; b64?: string }>;
};

function normalizeImageMime(input: string | undefined) {
  const mime = (input ?? "").toLowerCase().trim();
  if (mime === "image/jpg") return "image/jpeg";
  if (mime === "image/jpeg" || mime === "image/png" || mime === "image/webp") return mime;
  return null;
}

function extractBase64(resUnknown: unknown) {
  const res = resUnknown as ImagesB64Response;
  const item = res.data?.[0] ?? null;
  const b64 = item?.b64_json ?? item?.b64 ?? null;
  if (!b64 || typeof b64 !== "string") throw new Error("Unexpected OpenAI image response");
  return b64;
}

export async function POST(request: Request) {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return new Response("OPENAI_API_KEY no está configurada en Vercel.", {
      status: 400,
      headers: { "content-type": "text/plain; charset=utf-8" }
    });
  }

  const form = await request.formData();
  const photo = form.get("photo");
  const name = String(form.get("name") ?? "").trim();

  if (!(photo instanceof File)) {
    return new Response("Falta el archivo 'photo'.", {
      status: 400,
      headers: { "content-type": "text/plain; charset=utf-8" }
    });
  }

  const mime = normalizeImageMime(photo.type);
  if (!mime) {
    return new Response("Formato no soportado. Usa JPG, PNG o WEBP.", {
      status: 400,
      headers: { "content-type": "text/plain; charset=utf-8" }
    });
  }

  const client = new OpenAI({ apiKey });
  const inputBuffer = Buffer.from(await photo.arrayBuffer());
  // DALL·E 2 edits typically require a square PNG (<4MB). We normalize on the server.
  async function toSquarePng(maxSize: number) {
    return await sharp(inputBuffer)
      .rotate()
      .resize(maxSize, maxSize, { fit: "cover" })
      // Edits requires an alpha channel (RGBA/LA/L); JPG-derived images are RGB.
      .ensureAlpha()
      .png()
      .toBuffer();
  }

  let pngBuffer = await toSquarePng(1024);
  if (pngBuffer.byteLength > 3_900_000) pngBuffer = await toSquarePng(768);
  if (pngBuffer.byteLength > 3_900_000) pngBuffer = await toSquarePng(512);

  if (pngBuffer.byteLength > 3_900_000) {
    return new Response("La imagen sigue siendo muy grande para generar el avatar. Prueba con otra foto.", {
      status: 413,
      headers: { "content-type": "text/plain; charset=utf-8" }
    });
  }

  const input = await toFile(pngBuffer, "photo.png", { type: "image/png" });
  const meta = await sharp(pngBuffer).metadata();
  const maskW = meta.width ?? 512;
  const maskH = meta.height ?? 512;
  const maskBuffer = await sharp({
    create: {
      width: maskW,
      height: maskH,
      channels: 4,
      background: { r: 0, g: 0, b: 0, alpha: 0 }
    }
  })
    .png()
    .toBuffer();
  const mask = await toFile(maskBuffer, "mask.png", { type: "image/png" });

  const prompt =
    "Turn this person into a cute 2D cartoon video game avatar (kid-friendly). " +
    "Keep facial features recognizable, clean outlines, bright colors, soft shading, and a friendly smile. " +
    "Simple background. Sticker-like composition centered on the face and shoulders.";

  const imagesApi = (client as unknown as { images: { edit: (args: unknown) => Promise<unknown> } }).images;
  const requestArgs = {
    model: "dall-e-2",
    prompt,
    // Smaller output reduces payload; still looks good for profile avatars.
    size: "512x512",
    // Keep args minimal for compatibility across API revisions.
    response_format: "b64_json"
  } as const;

  try {
    const resUnknown: unknown = await imagesApi.edit({ ...requestArgs, image: input, mask });

    const b64 = extractBase64(resUnknown);
    const avatarDataUrl = `data:image/png;base64,${b64}`;
    const displayName = name ? `Avatar de ${name}` : "Avatar";

    return Response.json({ ok: true, avatarImageUrl: avatarDataUrl, alt: displayName });
  } catch (e) {
    const anyErr = e as unknown as { status?: number; message?: string; error?: { message?: string } };
    const status = typeof anyErr?.status === "number" ? anyErr.status : 502;
    const msg =
      anyErr?.error?.message ??
      (e instanceof Error ? e.message : "No se pudo generar el avatar con OpenAI.");
    return new Response(msg, {
      status,
      headers: { "content-type": "text/plain; charset=utf-8" }
    });
  }
}

