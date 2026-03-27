import { Workout } from "../models/Workout.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const listWorkouts = asyncHandler(async (req, res) => {
  const { search = "", category } = req.query;
  const query = {
    user: req.user._id,
    title: { $regex: search, $options: "i" }
  };

  if (category) {
    query.category = category;
  }

  const workouts = await Workout.find(query).sort({ workoutDate: -1 });
  res.json({ workouts });
});

export const createWorkout = asyncHandler(async (req, res) => {
  const workout = await Workout.create({
    ...req.body,
    user: req.user._id
  });

  res.status(201).json({ workout });
});

export const updateWorkout = asyncHandler(async (req, res) => {
  const workout = await Workout.findOneAndUpdate(
    { _id: req.params.id, user: req.user._id },
    req.body,
    { new: true }
  );

  if (!workout) {
    res.status(404);
    throw new Error("Workout not found");
  }

  res.json({ workout });
});

export const deleteWorkout = asyncHandler(async (req, res) => {
  const workout = await Workout.findOneAndDelete({
    _id: req.params.id,
    user: req.user._id
  });

  if (!workout) {
    res.status(404);
    throw new Error("Workout not found");
  }

  res.json({ message: "Workout deleted" });
});
