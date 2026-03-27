import { Nutrition } from "../models/Nutrition.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const listNutrition = asyncHandler(async (req, res) => {
  const { mealType, search = "" } = req.query;
  const query = { user: req.user._id };

  if (mealType) {
    query.mealType = mealType;
  }

  const entries = await Nutrition.find(query).sort({ loggedAt: -1 });
  const filtered = entries.filter((entry) =>
    entry.items.some((item) => item.name.toLowerCase().includes(search.toLowerCase()))
  );

  res.json({ entries: search ? filtered : entries });
});

export const createNutrition = asyncHandler(async (req, res) => {
  const entry = await Nutrition.create({
    ...req.body,
    user: req.user._id
  });

  res.status(201).json({ entry });
});

export const updateNutrition = asyncHandler(async (req, res) => {
  const entry = await Nutrition.findOneAndUpdate(
    { _id: req.params.id, user: req.user._id },
    req.body,
    { new: true }
  );

  if (!entry) {
    res.status(404);
    throw new Error("Nutrition entry not found");
  }

  res.json({ entry });
});

export const deleteNutrition = asyncHandler(async (req, res) => {
  const entry = await Nutrition.findOneAndDelete({
    _id: req.params.id,
    user: req.user._id
  });

  if (!entry) {
    res.status(404);
    throw new Error("Nutrition entry not found");
  }

  res.json({ message: "Nutrition entry deleted" });
});
