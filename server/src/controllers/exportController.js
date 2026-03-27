import { Nutrition } from "../models/Nutrition.js";
import { Progress } from "../models/Progress.js";
import { Workout } from "../models/Workout.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const quote = (value) => `"${String(value ?? "").replaceAll("\"", "\"\"")}"`;
const csv = (headers, rows) => [headers.join(","), ...rows.map((row) => row.map(quote).join(","))].join("\n");

export const exportData = asyncHandler(async (req, res) => {
  const [workouts, nutrition, progress] = await Promise.all([
    Workout.find({ user: req.user._id }).sort({ workoutDate: -1 }),
    Nutrition.find({ user: req.user._id }).sort({ loggedAt: -1 }),
    Progress.find({ user: req.user._id }).sort({ recordedAt: -1 })
  ]);

  const type = req.query.type || "workouts";

  if (type === "nutrition") {
    const body = csv(
      ["mealType", "loggedAt", "items", "calories", "protein", "carbs", "fats"],
      nutrition.map((entry) => [
        entry.mealType,
        entry.loggedAt.toISOString(),
        entry.items.map((item) => `${item.name} (${item.quantity})`).join("; "),
        entry.items.reduce((sum, item) => sum + item.calories, 0),
        entry.items.reduce((sum, item) => sum + item.protein, 0),
        entry.items.reduce((sum, item) => sum + item.carbs, 0),
        entry.items.reduce((sum, item) => sum + item.fats, 0)
      ])
    );
    res.setHeader("Content-Type", "text/csv");
    return res.send(body);
  }

  if (type === "progress") {
    const body = csv(
      ["recordedAt", "weight", "bodyFat", "waist", "runTime5k", "benchPress", "squat"],
      progress.map((entry) => [
        entry.recordedAt.toISOString(),
        entry.weight,
        entry.bodyFat,
        entry.waist,
        entry.runTime5k,
        entry.benchPress,
        entry.squat
      ])
    );
    res.setHeader("Content-Type", "text/csv");
    return res.send(body);
  }

  const body = csv(
    ["title", "category", "date", "durationMinutes", "tags", "exerciseCount"],
    workouts.map((workout) => [
      workout.title,
      workout.category,
      workout.workoutDate.toISOString(),
      workout.durationMinutes,
      workout.tags.join("|"),
      workout.exercises.length
    ])
  );
  res.setHeader("Content-Type", "text/csv");
  return res.send(body);
});
