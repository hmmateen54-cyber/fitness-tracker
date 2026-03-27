import { Progress } from "../models/Progress.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const listProgress = asyncHandler(async (req, res) => {
  const progress = await Progress.find({ user: req.user._id }).sort({ recordedAt: 1 });
  res.json({ progress });
});

export const createProgress = asyncHandler(async (req, res) => {
  const entry = await Progress.create({
    ...req.body,
    user: req.user._id
  });

  res.status(201).json({ entry });
});

export const updateProgress = asyncHandler(async (req, res) => {
  const entry = await Progress.findOneAndUpdate(
    { _id: req.params.id, user: req.user._id },
    req.body,
    { new: true }
  );

  if (!entry) {
    res.status(404);
    throw new Error("Progress entry not found");
  }

  res.json({ entry });
});

export const deleteProgress = asyncHandler(async (req, res) => {
  const entry = await Progress.findOneAndDelete({
    _id: req.params.id,
    user: req.user._id
  });

  if (!entry) {
    res.status(404);
    throw new Error("Progress entry not found");
  }

  res.json({ message: "Progress entry deleted" });
});
