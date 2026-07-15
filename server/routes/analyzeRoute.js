import express from "express";
import protect from "../middleware/authMiddleware.js";

import {
  analyzeMessage,
  getHistory,
  getCaseById,
} from "../controllers/analyzeController.js";

const router = express.Router();

router.post("/", protect, analyzeMessage);

router.get(
  "/history",
  protect,
  getHistory
);

router.get("/:caseId", getCaseById);

export default router;