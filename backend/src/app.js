import express from "express";
import cors from "cors";

import jobRoutes from "./routes/jobRoutes.js";
import applicationRoutes from "./routes/applicationRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import authorizationRoutes from "./routes/authorizationRoutes.js";

import errorHandler from "./middleware/errorHandler.js";

const app = express();

// ✅ VERY IMPORTANT: CORS first
app.use(cors());

// ✅ Parse JSON
app.use(express.json());

// ✅ Routes
app.use("/api/auth", authorizationRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/jobs", jobRoutes);
app.use("/api/applications", applicationRoutes);

// ✅ 404 handler
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// ✅ Global error handler (ALWAYS last)
app.use(errorHandler);

export default app;