import { User } from "../models/User.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const sanitizeUser = (user) => ({
  _id: user._id,
  name: user.name,
  username: user.username,
  email: user.email,
  profilePicture: user.profilePicture,
  bio: user.bio,
  settings: user.settings,
  createdAt: user.createdAt
});

export const updateProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);

  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }

  user.name = req.body.name ?? user.name;
  user.bio = req.body.bio ?? user.bio;
  user.profilePicture = req.body.profilePicture ?? user.profilePicture;

  if (req.body.settings) {
    user.settings.theme = req.body.settings.theme ?? user.settings.theme;
    user.settings.units = req.body.settings.units ?? user.settings.units;
    user.settings.workoutReminders =
      req.body.settings.workoutReminders ?? user.settings.workoutReminders;
    user.settings.mealReminders = req.body.settings.mealReminders ?? user.settings.mealReminders;
  }

  const updated = await user.save();

  res.json({
    user: sanitizeUser(updated)
  });
});
