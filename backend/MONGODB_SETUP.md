# MongoDB + Mongoose Setup Guide

## Overview
This document explains the MongoDB and Mongoose integration for the Co-op Application Tracker backend.

## Member 1 Responsibilities - COMPLETED 

### Tasks Completed:
1.  Installed and configured MongoDB and Mongoose
2.  Created database connection (`config/db.js`)
3.  Set up environment variables (`.env`)
4.  Initialized database connection in `server.js`
5.  Created base models folder (`src/models/`)
6.  Created User model (`src/models/User.js`)

---

##  Installed Packages

```json
{
  "mongoose": "^8.x.x",
  "dotenv": "^16.x.x"
}
```

---

##  File Structure

```
backend/
├── config/
│   └── db.js                    # MongoDB connection configuration
├── src/
│   ├── models/
│   │   └── User.js              # User Mongoose model
│   ├── config.js                # Updated to use environment variables
│   └── controllers/
│       └── authorizationController.js  # Updated to use User model
├── .env                         # Environment variables (DO NOT COMMIT)
├── .env.example                 # Example environment file
└── server.js                    # Updated with DB initialization
```

---

## Configuration Files

### 1. `.env` File
Contains sensitive configuration (already created):
```env
PORT=3000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/coop-tracker
JWT_SECRET=your-secret-key-change-in-production
```

### 2. `config/db.js`
MongoDB connection logic with error handling and graceful shutdown.

### 3. `src/config.js`
Centralized configuration using environment variables.


##  User Model Schema

The User model includes:
- **Fields**: name, email, password_hash, role, is_active
- **Timestamps**: createdAt, updatedAt (automatic)
- **Validation**: Email format, required fields, role enum
- **Methods**: 
  - `comparePassword()` - Compare passwords for login
  - `toJSON()` - Remove sensitive data from responses
- **Statics**: 
  - `findByEmail()` - Find user by email
- **Middleware**: 
  - Pre-save hook to hash passwords automatically


