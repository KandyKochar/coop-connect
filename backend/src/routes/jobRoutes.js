import express from "express";
import {
    listJobs,
    getJobById,
    createJob,
    updateJob,
    updateJobStatus
} from "../controllers/jobController.js";
import { protect } from "../middleware/authMiddleware.js";
import { authorize } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.get("/", protect, listJobs); // Anyone that is logged in can see the job list
router.get("/:jobId", protect, getJobById);
router.post("/", protect, authorize("EMPLOYER"), createJob); // Only Employers can create new job postings
router.put("/:jobId", protect, authorize("EMPLOYER"), updateJob);
router.patch("/:jobId/status", protect, authorize("EMPLOYER"), updateJobStatus);

export default router;
