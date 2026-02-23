import mongoose from "mongoose";

let connectPromise: Promise<typeof mongoose> | null = null;

export async function connectMongo(mongoUri: string) {
  mongoose.set("strictQuery", true);
  if (mongoose.connection.readyState === 1) return;
  if (!connectPromise) {
    connectPromise = mongoose.connect(mongoUri);
  }
  await connectPromise;
}

