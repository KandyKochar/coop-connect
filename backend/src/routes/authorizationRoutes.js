import express from "express";
import { signupPlaceholder, loginPlaceholder } from "../controllers/authorizationController.js";

const router = express.Router();

router.post("/signup", signupPlaceholder);
router.post("/login", loginPlaceholder);

export default router;