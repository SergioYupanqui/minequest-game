import mongoose, { type InferSchemaType } from "mongoose";

const FeedbackSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, required: true, ref: "User" },
    topic: { type: String, required: true, trim: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, required: true, trim: true },
    recommendation: { type: String, required: false, trim: true, default: "" },
    idea: { type: String, required: false, trim: true, default: "" },
    photoUrl: { type: String, required: false, default: "" }
  },
  { timestamps: true }
);

export type FeedbackDoc = InferSchemaType<typeof FeedbackSchema> & {
  _id: mongoose.Types.ObjectId;
};

export const FeedbackModel =
  (mongoose.models.Feedback as mongoose.Model<FeedbackDoc>) ||
  mongoose.model<FeedbackDoc>("Feedback", FeedbackSchema);

