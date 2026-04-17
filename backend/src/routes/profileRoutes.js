import express from "express";
import { getProfile, updateProfile, getStudentProfilePublic } from "../controllers/profileController.js";
import { protect, authorize } from "../middleware/authMiddleware.js";

const router = express.Router();

// All profile routes require a valid token
router.use(protect);

router.get("/me", getProfile);
router.get("/student/:userId", protect, authorize("EMPLOYER"), getStudentProfilePublic);
router.put("/me", updateProfile);

export default router;