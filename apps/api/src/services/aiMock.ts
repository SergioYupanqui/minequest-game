import crypto from "node:crypto";
import type { MissionPlaceId } from "../data/config.js";

export async function transformImageToAvatar(params: {
  inputBuffer: Buffer;
  sizePx?: number;
}) {
  const size = params.sizePx ?? 256;
  const hash = crypto.createHash("sha256").update(params.inputBuffer).digest("hex");
  const hue = parseInt(hash.slice(0, 3), 16) % 360;
  const hue2 = (hue + 45) % 360;
  const eye = (parseInt(hash.slice(3, 4), 16) % 3) + 1;
  const mouth = parseInt(hash.slice(4, 5), 16) % 3;

  const bg = `hsl(${hue} 90% 65%)`;
  const accent = `hsl(${hue2} 85% 45%)`;

  const eyeY = 110;
  const eyeX = 90;
  const eyeR = 10 + eye;

  const mouthPath =
    mouth === 0
      ? `M90 165 C120 190 136 190 166 165`
      : mouth === 1
        ? `M95 170 C120 160 140 160 165 170`
        : `M105 175 C122 155 138 155 155 175`;

  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 256 256">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${bg}"/>
      <stop offset="1" stop-color="${accent}"/>
    </linearGradient>
    <filter id="s" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="6" stdDeviation="6" flood-color="rgba(0,0,0,0.25)"/>
    </filter>
  </defs>
  <rect x="0" y="0" width="256" height="256" rx="44" fill="url(#g)"/>
  <g filter="url(#s)">
    <circle cx="128" cy="132" r="82" fill="rgba(255,255,255,0.35)"/>
    <circle cx="128" cy="132" r="74" fill="rgba(255,255,255,0.35)"/>
  </g>
  <g>
    <circle cx="${128 - eyeX / 2}" cy="${eyeY}" r="${eyeR}" fill="#0f172a"/>
    <circle cx="${128 + eyeX / 2}" cy="${eyeY}" r="${eyeR}" fill="#0f172a"/>
    <circle cx="${128 - eyeX / 2 - 3}" cy="${eyeY - 3}" r="4" fill="white" opacity="0.8"/>
    <circle cx="${128 + eyeX / 2 - 3}" cy="${eyeY - 3}" r="4" fill="white" opacity="0.8"/>
    <path d="${mouthPath}" fill="none" stroke="#0f172a" stroke-width="10" stroke-linecap="round"/>
    <path d="M128 118 C122 130 122 136 128 146 C134 136 134 130 128 118Z" fill="rgba(15,23,42,0.25)"/>
  </g>
  <g opacity="0.25">
    <circle cx="60" cy="62" r="10" fill="white"/>
    <circle cx="210" cy="78" r="8" fill="white"/>
    <circle cx="190" cy="210" r="12" fill="white"/>
  </g>
</svg>`;

  return { avatarSvg: Buffer.from(svg, "utf-8") };
}

export function validateLocationImage(params: {
  expectedPlaceId: MissionPlaceId;
  declaredPlaceId: MissionPlaceId;
  imageBuffer: Buffer;
}) {
  const hash = crypto.createHash("sha256").update(params.imageBuffer).digest("hex");
  const confidence = (parseInt(hash.slice(0, 2), 16) / 255) * 0.25 + 0.75;

  const isMatch = params.expectedPlaceId === params.declaredPlaceId;

  return {
    isMatch,
    confidence: Number(confidence.toFixed(2)),
    reason: isMatch ? "match_by_declared_label" : "mismatch_by_declared_label"
  };
}

