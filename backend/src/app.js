import express from "express";
import jobRoutes from "./routes/jobRoutes.js";
import applicationRoutes from "./routes/applicationRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";

// Added By Khush: Import your auth routes
import authorizationRoutes from "./routes/authorizationRoutes.js";

const app = express();

app.use(express.json());

// Core API routes
// Added By Khushi: Register the auth routes
app.use("/api/auth", authorizationRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/jobs", jobRoutes);
app.use("/api/applications", applicationRoutes);

// Simple 404 error
app.use((req, res) => {
    res.status(404).json({ message: "Route not found" });
});

export default app;
