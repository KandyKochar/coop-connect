import express from "express";
import { listApplications, createApplicationPlaceholder } from "../controllers/applicationController.js";
import { protect } from "../middleware/authMiddleware.js";
import { authorize } from "../middleware/roleMiddleware.js";

const router = express.Router();

// Protects the GET route so that students and employers only see what they own
router.get("/", protect, listApplications);

// Only Students are authorized to apply for jobs 
router.post("/", protect, authorize('STUDENT'), createApplicationPlaceholder);

export default router;