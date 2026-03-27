import express from "express";
import {
  createProgress,
  deleteProgress,
  listProgress,
  updateProgress
} from "../controllers/progressController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect);
router.route("/").get(listProgress).post(createProgress);
router.route("/:id").put(updateProgress).delete(deleteProgress);

export default router;
