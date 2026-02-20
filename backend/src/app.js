import express from "express";
import jobRoutes from "./routes/jobRoutes.js";
import applicationRoutes from "./routes/applicationRoutes.js";

const app = express();

app.use(express.json());

// Core API routes
app.use("/api/jobs", jobRoutes);
app.use("/api/applications", applicationRoutes);

// Simple 404 error
app.use((req, res) => {
    res.status(404).json({ message: "Route not found" });
});

export default app;