import mongoose from "mongoose";

const exerciseSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    sets: { type: Number, default: 0 },
    reps: { type: Number, default: 0 },
    weight: { type: Number, default: 0 },
    notes: { type: String, default: "" }
  },
  { _id: false }
);

const workoutSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    title: { type: String, required: true, trim: true },
    category: { type: String, default: "strength" },
    tags: [{ type: String, trim: true }],
    workoutDate: { type: Date, default: Date.now },
    durationMinutes: { type: Number, default: 45 },
    exercises: [exerciseSchema],
    notes: { type: String, default: "" }
  },
  { timestamps: true }
);

export const Workout = mongoose.model("Workout", workoutSchema);
