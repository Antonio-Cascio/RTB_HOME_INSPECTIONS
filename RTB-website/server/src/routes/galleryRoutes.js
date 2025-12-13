import express from "express";
import {
  getGalleryImages,
  getCategories,
  createGalleryImage,
  updateGalleryImage,
  deleteGalleryImage,
} from "../controllers/galleryControllers.js";
import { protect, authorize } from "../middleware/auth.js";
import upload from "../middleware/upload.js";

const router = express.Router();

// Public routes
router.get("/", getGalleryImages);
router.get("/categories", getCategories);

// Admin routes
// upload.single('image') allows file upload, but it's optional (can also use URL)
router.post("/", protect, authorize("admin"), upload.single("image"), createGalleryImage);
router.put("/:id", protect, authorize("admin"), upload.single("image"), updateGalleryImage);
router.delete("/:id", protect, authorize("admin"), deleteGalleryImage);

export default router;

