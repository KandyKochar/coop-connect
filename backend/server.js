import app from "./src/app.js";
import config from "./src/config.js";
import connectDB from "./config/db.js";

// Connect to MongoDB
connectDB();

// Start the server
app.listen(config.port, () => {
    console.log(`🚀 Co-op Applications Tracker API running on http://localhost:${config.port}`);
    console.log(`📝 Environment: ${config.nodeEnv}`);
});