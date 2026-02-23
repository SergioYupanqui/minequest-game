import type { Request, Response } from "express";
import { env } from "../src/config/env.js";
import { connectMongo } from "../src/db/mongo.js";
import { createApp } from "../src/app.js";

let appPromise: Promise<ReturnType<typeof createApp>> | null = null;
let mongoPromise: Promise<void> | null = null;

export default async function handler(req: Request, res: Response) {
  if (!mongoPromise) mongoPromise = connectMongo(env.MONGODB_URI);
  await mongoPromise;

  if (!appPromise) appPromise = createApp();
  const app = await appPromise;

  return app(req, res);
}

