import path from "node:path";
import fs from "node:fs/promises";
import { put } from "@vercel/blob";
import { env } from "../config/env.js";
import { AVATAR_DIR, FEEDBACK_DIR, MISSION_DIR, ORIGINAL_DIR, UPLOADS_DIR, ensureUploadDirs, makeFileName, toPublicUploadUrl } from "./files.js";

type UploadFolder = "original" | "avatar" | "missions" | "feedback";

function isAbsoluteHttpUrl(value: string) {
  return /^https?:\/\//i.test(value);
}

function dirFor(folder: UploadFolder) {
  if (folder === "original") return ORIGINAL_DIR;
  if (folder === "avatar") return AVATAR_DIR;
  if (folder === "missions") return MISSION_DIR;
  return FEEDBACK_DIR;
}

function localFsPathFromPublicUrl(urlOrPath: string) {
  if (!urlOrPath.startsWith("/uploads/")) return null;
  const rel = urlOrPath.replace(/^\/uploads\//, "");
  return path.join(UPLOADS_DIR, rel);
}

export async function saveUpload(params: {
  folder: UploadFolder;
  ext: string;
  contentType: string;
  data: Buffer | string;
  namePrefix?: string;
}) {
  const baseName = makeFileName(params.ext);
  const fileName = params.namePrefix ? `${params.namePrefix}${baseName}` : baseName;

  if (env.BLOB_READ_WRITE_TOKEN) {
    const key = `${params.folder}/${fileName}`;
    const blob = await put(key, params.data, {
      access: "public",
      contentType: params.contentType,
      token: env.BLOB_READ_WRITE_TOKEN
    });
    return blob.url;
  }

  await ensureUploadDirs();
  const fsPath = path.join(dirFor(params.folder), fileName);
  await fs.writeFile(fsPath, params.data);
  return toPublicUploadUrl(`${params.folder}/${fileName}`);
}

export async function readUpload(urlOrPath: string) {
  if (isAbsoluteHttpUrl(urlOrPath)) {
    const res = await fetch(urlOrPath);
    if (!res.ok) throw new Error(`Failed to fetch upload: ${res.status}`);
    return Buffer.from(await res.arrayBuffer());
  }

  const fsPath = localFsPathFromPublicUrl(urlOrPath);
  if (!fsPath) throw new Error("Unsupported upload path");
  return await fs.readFile(fsPath);
}

