import path from "node:path";
import fs from "node:fs/promises";
import { nanoid } from "nanoid";
import { env } from "../config/env.js";

export const UPLOADS_DIR = path.join(process.cwd(), "uploads");
export const ORIGINAL_DIR = path.join(UPLOADS_DIR, "original");
export const AVATAR_DIR = path.join(UPLOADS_DIR, "avatar");
export const MISSION_DIR = path.join(UPLOADS_DIR, "missions");
export const FEEDBACK_DIR = path.join(UPLOADS_DIR, "feedback");

export async function ensureUploadDirs() {
  // When running on Vercel with Blob storage, we don't write to local disk.
  if (env.BLOB_READ_WRITE_TOKEN) return;
  await fs.mkdir(ORIGINAL_DIR, { recursive: true });
  await fs.mkdir(AVATAR_DIR, { recursive: true });
  await fs.mkdir(MISSION_DIR, { recursive: true });
  await fs.mkdir(FEEDBACK_DIR, { recursive: true });
}

export function makeFileName(ext: string) {
  const safeExt = ext.startsWith(".") ? ext : `.${ext}`;
  return `${nanoid(16)}${safeExt}`;
}

export function toPublicUploadUrl(relativePathFromUploads: string) {
  const clean = relativePathFromUploads.replaceAll("\\", "/").replace(/^\/+/, "");
  return `/uploads/${clean}`;
}

