import express from "express";
import { listJobs, createJobPlaceholder } from "../controllers/jobController.js";
import { protect } from "../middleware/authMiddleware.js";
import { authorize } from "../middleware/roleMiddleware.js";

const router = express.Router();

// Anyone that is logged in can see the job list
router.get("/", protect, listJobs); 

// Only Employers can create new job postings
router.post("/", protect, authorize('EMPLOYER'), createJobPlaceholder);

export default router;