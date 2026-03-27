import mongoose from "mongoose";

const progressSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    recordedAt: { type: Date, default: Date.now },
    weight: { type: Number, required: true },
    bodyFat: { type: Number, default: null },
    chest: { type: Number, default: null },
    waist: { type: Number, default: null },
    hips: { type: Number, default: null },
    runTime5k: { type: Number, default: null },
    benchPress: { type: Number, default: null },
    squat: { type: Number, default: null },
    notes: { type: String, default: "" }
  },
  { timestamps: true }
);

export const Progress = mongoose.model("Progress", progressSchema);
