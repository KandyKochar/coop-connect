import express from "express";
import { listApplications, createApplicationPlaceholder } from "../controllers/applicationController.js";

const router = express.Router();

router.get("/", listApplications);
router.post("/", createApplicationPlaceholder);

export default router;