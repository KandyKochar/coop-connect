import express from "express";
import {
    listApplications,
    createApplication,
    updateApplicationStatus,
    getApplicationStatusHistory
} from "../controllers/applicationController.js";
import { protect } from "../middleware/authMiddleware.js";
import { authorize } from "../middleware/roleMiddleware.js";
import { checkDeadline } from "../middleware/validationMiddleware.js";

const router = express.Router();

router.get("/", protect, listApplications); // Protects the GET route so that students and employers only see what they own
router.post("/", protect, authorize("STUDENT"), checkDeadline, createApplication); // Only Students are authorized to apply for jobs 
router.patch("/:applicationId/status", protect, authorize("EMPLOYER"), updateApplicationStatus);
router.get("/:applicationId/history", protect, getApplicationStatusHistory);

export default router;