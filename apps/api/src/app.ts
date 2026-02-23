import express from "express";
import cors from "cors";
import morgan from "morgan";
import path from "node:path";
import { apiRouter } from "./routes/api.js";
import { env } from "./config/env.js";
import { ensureUploadDirs, UPLOADS_DIR } from "./utils/files.js";

export async function createApp() {
  await ensureUploadDirs();

  const app = express();

  app.use(
    cors({
      origin: env.WEB_ORIGIN,
      credentials: false
    })
  );
  app.use(morgan("dev"));
  app.use(express.json({ limit: "2mb" }));

  app.use("/uploads", express.static(path.resolve(UPLOADS_DIR)));
  app.use("/api", apiRouter);

  return app;
}

