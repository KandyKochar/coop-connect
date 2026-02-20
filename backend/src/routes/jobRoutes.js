import express from "express";
import { listJobs, createJobPlaceholder } from "../controllers/jobController.js";

const router = express.Router();

router.get("/", listJobs);
router.post("/", createJobPlaceholder);

export default router;