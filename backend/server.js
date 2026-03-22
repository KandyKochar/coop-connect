import app from "./src/app.js";
import config from "./src/config.js";
import connectDB from "./config/db.js";

// Connect to MongoDB
try {
    await connectDB(); // Now the app won't start until the DB is ready
    
    app.listen(config.port, () => {
        console.log(`🚀 Co-op Applications Tracker API running on http://localhost:${config.port}`);
        console.log(`📝 Environment: ${config.nodeEnv}`);
    });
} catch (error) {
    console.error("❌ Error: Could not start server due to DB failure", error);
    process.exit(1);
}