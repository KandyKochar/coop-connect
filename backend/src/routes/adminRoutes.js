import express from "express";
import { getAllUsers, toggleUserStatus, getAllJobs, getAllApplications } from "../controllers/adminController.js"; 
import { protect } from "../middleware/authMiddleware.js";
import { authorize } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.use(protect, authorize('ADMIN'));

router.get("/users", getAllUsers);
router.patch("/users/:userId/status", toggleUserStatus);

router.get("/jobs", getAllJobs);
router.get("/applications", getAllApplications);

export default router;