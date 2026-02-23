import OpenAI from "openai";
import { toFile } from "openai/uploads";
import { env } from "../config/env.js";

type ImagesB64Response = {
  data?: Array<{ b64_json?: string; b64?: string }>;
};

function normalizeImageMime(input: string | undefined) {
  const mime = (input ?? "").toLowerCase().trim();
  if (mime === "image/jpg") return "image/jpeg";
  if (mime === "image/jpeg" || mime === "image/png" || mime === "image/webp") return mime;
  return null;
}

export async function transformImageToAvatar(params: { inputBuffer: Buffer; sizePx: number; mimeType?: string }) {
  if (!env.OPENAI_API_KEY) {
    throw new Error("OPENAI_API_KEY no está configurada en el backend.");
  }

  const client = new OpenAI({ apiKey: env.OPENAI_API_KEY });

  const mime = normalizeImageMime(params.mimeType);
  if (!mime) {
    throw new Error(
      "Formato de imagen no soportado. Usa JPG, PNG o WEBP."
    );
  }

  // Convert the uploaded photo buffer into a file that the SDK can send.
  const ext = mime === "image/png" ? "png" : mime === "image/webp" ? "webp" : "jpg";
  const input = await toFile(params.inputBuffer, `photo.${ext}`, { type: mime });

  const prompt =
    "Turn this person into a cute 2D cartoon video game avatar (kid-friendly). " +
    "Keep facial features recognizable, clean outlines, bright colors, soft shading, and a friendly smile. " +
    "Simple background. Sticker-like composition centered on the face and shoulders.";

  // The Images API response shape can vary between SDK versions; we extract base64 defensively.
  const imagesApi = (client as unknown as { images: { edit: (args: unknown) => Promise<unknown> } }).images;
  const request = {
    model: "gpt-image-1",
    prompt,
    size: "1024x1024",
    output_format: "png",
    background: "opaque",
    input_fidelity: "high"
  } as const;

  // The Images Edit API expects multipart form-data key `image` (single) or `image[]` (multiple).
  // The Node SDK maps both cases to the `image` parameter (single File or File[]), not `images`.
  let resUnknown: unknown;
  try {
    resUnknown = await imagesApi.edit({ ...request, image: input });
  } catch {
    resUnknown = await imagesApi.edit({ ...request, image: [input] });
  }

  const res = resUnknown as ImagesB64Response;
  const item = res.data?.[0] ?? null;
  const b64 = item?.b64_json ?? item?.b64 ?? null;
  if (!b64 || typeof b64 !== "string") throw new Error("Unexpected OpenAI image response");

  return { avatarBuffer: Buffer.from(b64, "base64"), ext: ".png" as const };
}

