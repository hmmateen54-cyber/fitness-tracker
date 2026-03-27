import express from "express";
import {
  createNutrition,
  deleteNutrition,
  listNutrition,
  updateNutrition
} from "../controllers/nutritionController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect);
router.route("/").get(listNutrition).post(createNutrition);
router.route("/:id").put(updateNutrition).delete(deleteNutrition);

export default router;
