import express from "express";
import {
  createContactRequest,
  getAllContactRequests,
  updateContactRequest,
  deleteContactRequest,
} from "../controllers/contactControllers.js";
import { protect, authorize } from "../middleware/auth.js";

const router = express.Router();

// Create contact request (requires login) - must come before GET / to avoid conflict
router.post("/", protect, createContactRequest);

// Admin routes - get all, update, delete
router.get("/", protect, authorize("admin"), getAllContactRequests);
router.put("/:id", protect, authorize("admin"), updateContactRequest);
router.delete("/:id", protect, authorize("admin"), deleteContactRequest);

export default router;

