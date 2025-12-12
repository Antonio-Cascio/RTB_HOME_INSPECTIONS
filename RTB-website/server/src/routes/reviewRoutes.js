import express from "express";
import {
  createReview,
  getReviews,
  getAllReviews,
  approveReview,
  deleteReview,
} from "../controllers/reviewControllers.js";
import { protect, authorize } from "../middleware/auth.js";

const router = express.Router();

// Public route - get all approved reviews
router.get("/", getReviews);

// Protected routes
router.post("/", protect, createReview);

// Admin routes
router.get("/all", protect, authorize("admin"), getAllReviews);
router.put("/:id/approve", protect, authorize("admin"), approveReview);
router.delete("/:id", protect, authorize("admin"), deleteReview);

export default router;

