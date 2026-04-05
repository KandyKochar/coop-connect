import dotenv from 'dotenv';

// Load environment variables from .env file
dotenv.config();

const config = {
    port: process.env.PORT || 3000,
    nodeEnv: process.env.NODE_ENV || 'development',
    mongodbUri: process.env.MONGODB_URI || 'mongodb://localhost:27017/coop-tracker',
    jwtSecret: process.env.JWT_SECRET || 'your-secret-key-change-in-production',
    kcUrl: process.env.KC_URL,
    kcRealm: process.env.KC_REALM,
    kcClientId: process.env.KC_CLIENT_ID
};

export default config;