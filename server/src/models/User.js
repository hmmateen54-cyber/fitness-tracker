import mongoose from "mongoose";

const settingsSchema = new mongoose.Schema(
  {
    theme: { type: String, default: "light" },
    units: { type: String, enum: ["metric", "imperial"], default: "metric" },
    workoutReminders: { type: Boolean, default: true },
    mealReminders: { type: Boolean, default: true }
  },
  { _id: false }
);

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    username: { type: String, required: true, unique: true, trim: true },
    email: { type: String, required: true, unique: true, trim: true, lowercase: true },
    password: { type: String, required: true, minlength: 6 },
    profilePicture: { type: String, default: "" },
    bio: { type: String, default: "" },
    settings: { type: settingsSchema, default: () => ({}) }
  },
  { timestamps: true }
);

export const User = mongoose.model("User", userSchema);
