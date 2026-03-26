import express from "express";
import { getAllUsers, toggleUserStatus } from "../controllers/adminController.js";
import { protect } from "../middleware/authMiddleware.js";
import { authorize } from "../middleware/roleMiddleware.js";

const router = express.Router();

// All routes here are protected and restricted for Admin use only
router.use(protect, authorize('ADMIN'));

// Manage account validity
router.get("/users", getAllUsers);
router.patch("/users/:userId/status", toggleUserStatus);

// Placeholder routes for global visibility (These can be implemented after Member 4/5's work are integrated)
router.get("/jobs", (req, res) => res.json({ message: "Admin: All jobs view" }));
router.get("/applications", (req, res) => res.json({ message: "Admin: All applications view" }));

export default router;