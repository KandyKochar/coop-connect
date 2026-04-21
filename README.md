# Co-op Application Tracker

A full-stack application for managing co-op placements with role-based authentication, professional document management, and secure data handling.

---

## Project Overview

This platform streamlines the recruitment lifecycle for students and employers. It features a centralized hub for job postings, a **Document Locker** for resume management, and interactive candidate previews for employers.

The system enforces strict security through local JWT and Keycloak SSO integration.

---

## Features

- **Multi-Role Authentication**: Secure access for Students, Employers, and Admins via JWT or Keycloak.
- **Document Management**: Students can upload and manage resumes; employers can download them directly.
- **Employer Candidate Preview**: Interactive modal to review student profiles (GPA, Skills, Bio).
- **Application Tracking**: Full lifecycle tracking with status history (e.g., Shortlisted, Interview, Offer).
- **Admin Governance**: System-wide control, including toggling user account status.

---

## Tech Stack

- **Frontend**: React 18, Vite, React Router v6, Axios  
- **Backend**: Node.js, Express, Multer  
- **Database**: MongoDB with Mongoose  
  - Collections: User, Student, Employer, Job, Application, History, Document  
- **Security**: JWT, Bcrypt, Keycloak  

---

## Project Structure

```bash
co-op-website/
├── backend/            # Express API, Mongoose Models, /uploads storage
├── frontend/           # React SPA, AuthContext, Protected Routes
├── keycloak/           # Realm configuration (realm-export.json)
├── start-app.bat       # Windows automation script
├── seed-all.bat        # Database seeding script
├── .env.example        # Environment template
└── README.md
```

---

## Environment Configuration

This project uses a `.env` file in the root directory.

### Setup
Copy `.env.example` into a new file:
```bash
cp .env.example .env
```

### Security Note
In production, `.env` files should be added to `.gitignore` to prevent secret leakage.

### Required Variables
```env
MONGODB_URI=mongodb://localhost:27017/coop-tracker
KC_URL=http://localhost:8080
JWT_SECRET=<development_secret>
```

---

## Setup Instructions

### 1. Keycloak Setup
1. Open Keycloak Admin Console at `http://localhost:8080`
2. Navigate to **Manage Realms -> Create Realm**
3. Import:
   ```
   keycloak/realm-export.json
   ```
4. Create test users and assign roles:
   - STUDENT
   - EMPLOYER
   - ADMIN

---

### 2. Installation & Launch

#### Option A: Automated (Windows)
```bash
start-app.bat
```

#### Option B: Manual (Universal)

**Backend**
```bash
cd backend
npm install
node server.js
```

**Frontend**
```bash
cd frontend
npm install
npm run dev
```

---

### 3. Database Seeding

Run:
```bash
seed-all.bat
```

### Default Credentials
- **Admin**: admin@example.com  
- **Employer**: jane@techcorp.com  
- **Student**: john@university.edu  
- **Password**: password123  

---

## Deployment Details

### Docker Deployment
```bash
docker-compose up --build
```

This launches:
- Frontend container  
- Backend container  
- MongoDB container  

All services communicate on a shared Docker network.

---

## Compliance

### Database
- 7 Mongoose collections with relational links  

### Security
- RBAC enforced at UI and API levels  

### Validation
- File type validation (PDF, DOCX)  
- Application deadlines enforced  
- Status transition rules enforced  
