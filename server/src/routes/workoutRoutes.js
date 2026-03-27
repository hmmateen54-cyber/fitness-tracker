import express from "express";
import {
  createWorkout,
  deleteWorkout,
  listWorkouts,
  updateWorkout
} from "../controllers/workoutController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect);
router.route("/").get(listWorkouts).post(createWorkout);
router.route("/:id").put(updateWorkout).delete(deleteWorkout);

export default router;
