import mongoose, { type InferSchemaType } from "mongoose";
import type { MissionPlaceId } from "../data/config.js";

const TriviaAnswerSchema = new mongoose.Schema(
  {
    questionId: { type: String, required: true },
    selectedIndex: { type: Number, required: true },
    isCorrect: { type: Boolean, required: true }
  },
  { _id: false }
);

const UserSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    age: { type: Number, required: true, min: 5, max: 120 },
    sex: {
      type: String,
      required: true,
      enum: ["Masculino", "Femenino", "Otro"]
    },
    occupation: { type: String, required: true, trim: true },
    miningPerception: {
      type: String,
      required: true,
      enum: ["Positiva", "Neutral", "Negativa", "No sé"]
    },
    region: { type: String, required: true },
    originalImageUrl: { type: String, required: true },
    avatarImageUrl: { type: String, required: true },
    score: { type: Number, required: true, default: 0 },
    level: { type: Number, required: true, default: 1 },
    completedMissions: {
      type: [String],
      required: true,
      default: []
    },
    triviaAnswers: { type: [TriviaAnswerSchema], required: true, default: [] }
  },
  { timestamps: true }
);

export type UserDoc = InferSchemaType<typeof UserSchema> & {
  _id: mongoose.Types.ObjectId;
  completedMissions: MissionPlaceId[];
};

export const UserModel =
  (mongoose.models.User as mongoose.Model<UserDoc>) ||
  mongoose.model<UserDoc>("User", UserSchema);

