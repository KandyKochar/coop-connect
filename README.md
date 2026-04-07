# Co-op Application Tracker
A full-stack application for managing co-op placements with role-based authentication and secure data handling.

## Features
- **Multi-Role Authentication**: Secure login and signup for Students, Employers, and Admins.
- **Role-Based Access Control (RBAC)**: Frontend and backend protection ensuring users only access authorized data.
- **Job Management**: Employers can post and manage jobs. Students can browse "ACTIVE" listings.
- **Application Tracking**: Full lifecycle tracking of co-op applications with status history.
- **Admin Governance**: Systemwide oversight, including the ability to toggle user account status.

## Tech Stack
- **Frontend**: React 18, Vite, React Router v6, Axios
- **Backend**: Node.js, Express
- **Database**: MongoDB with Mongoose (7 collections defined)
- **Security**: JWT for session management and Bcrypt for password hashing

## Project Structure
```
co-op-website/
├── backend/            # Express API, Mongoose Models, JWT Middleware
├── frontend/           # React SPA, AuthContext, Protected Routes
├── keycloak/           # Contains realm-export.json for SSO setup
├── start-app.bat       # Windows automation script
└── README.md
```

## Getting Started
### 1. Environment Setup
Create a `.env` file in the `/backend` folder. This file is required for the server to connect to the database and handle security.

Add the following variables to the file:
- `MONGODB_URI=mongodb://localhost:27017/coop-tracker` (or your Atlas URI)
- `JWT_SECRET=your_random_secret_string_here`
- `PORT=3000`
- `KC_URL=http://localhost:8080`
- `KC_REALM=coop-tracker-realm`
- `KC_CLIENT_ID=coop-tracker-app`

### 2. Keycloak Setup
To evaluate the delegated authentication:
1. **Install Keycloak:** Download and unzip Keycloak to `C:\Keycloak`
2. **Import Realm:**
- Launch Keycloak using the `start-app.bat` or `kc.bat start-dev`
- Log into the Admin console at `http://localhost:8080`
- Go to Manage Realms -> Create Realm -> Browse and select the `keycloak/realm-export.json` file provided in this repository.
3. **Create Test User:** Inside the coop-tracker-realm, create a user and assign them the **STUDENT**, **EMPLOYER** or **ADMIN** role in the Role Mapping tab to test delegated access.

### 3. Installation & Launch

#### Option A: Automated (Windows Only)
Run the root-level script to install dependencies and start both servers:

```bash
start-app.bat
```

#### Option B: Manual (Mac/Linux/Universal)
If you are not on Windows, open two separate terminals and run the following:

**Terminal 1: Backend**
```bash
cd backend
npm install
node server.js
```

**Terminal 2: Frontend**
```bash
cd frontend
npm install
npm run dev
```

- Backend API: Running on port 3000  
- Frontend (Vite): Running on port 5173  

### 3. Database Seeding
To populate the system with test data for evaluation, run the following in the `/backend` folder:

```bash
node seedJobs.js
```

This inserts initial "ACTIVE" job postings linked to an employer.

## Compliance
- **Database**: Implemented 6+ MongoDB collections with relational links (User → Student/Employer)
- **Security**: Enforced role based access at both the UI and API levels
- **Validation**: Backend enforced business rules, including application deadline checks and status based filtering