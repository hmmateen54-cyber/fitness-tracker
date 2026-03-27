import { Nutrition } from "../models/Nutrition.js";
import { Progress } from "../models/Progress.js";
import { Workout } from "../models/Workout.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const getDashboard = asyncHandler(async (req, res) => {
  const [recentWorkouts, recentMeals, progress] = await Promise.all([
    Workout.find({ user: req.user._id }).sort({ workoutDate: -1 }).limit(5),
    Nutrition.find({ user: req.user._id }).sort({ loggedAt: -1 }).limit(5),
    Progress.find({ user: req.user._id }).sort({ recordedAt: 1 })
  ]);

  const caloriesThisWeek = recentMeals.reduce((sum, entry) => {
    const entryCalories = entry.items.reduce((acc, item) => acc + item.calories, 0);
    return sum + entryCalories;
  }, 0);

  const latestProgress = progress.at(-1) || null;
  const firstProgress = progress[0] || null;

  res.json({
    stats: {
      totalWorkouts: recentWorkouts.length,
      caloriesThisWeek,
      currentWeight: latestProgress?.weight || 0,
      weightChange:
        latestProgress && firstProgress ? latestProgress.weight - firstProgress.weight : 0
    },
    recentWorkouts,
    recentMeals,
    progress
  });
});
