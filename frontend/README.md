# Co-op Application Tracker - Frontend

React frontend for the Co-op Application Tracker system.

## Features

- **Authentication**: Login and signup with role-based access (Student, Employer, Admin)
- **Job Listings**: Browse and view available co-op positions
- **Applications**: Students can apply to jobs, employers can review applications
- **Dashboard**: Role-specific dashboard for managing activities

## Tech Stack

- **React 18** - UI library
- **React Router v6** - Client-side routing
- **Axios** - HTTP client for API calls
- **Vite** - Build tool and dev server

## Project Structure

```
frontend/
├── src/
│   ├── components/       # Reusable components
│   │   └── ProtectedRoute.jsx
│   ├── context/          # React Context providers
│   │   └── AuthContext.jsx
│   ├── pages/            # Page components
│   │   ├── Login.jsx
│   │   ├── Signup.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Jobs.jsx
│   │   └── Applications.jsx
│   ├── services/         # API service layer
│   │   ├── api.js
│   │   ├── authService.js
│   │   ├── jobService.js
│   │   └── applicationService.js
│   ├── App.jsx           # Main app component with routes
│   ├── App.css           # Global styles
│   ├── main.jsx          # App entry point
│   └── index.css         # Base styles
├── index.html
├── vite.config.js
└── package.json
```

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## API Integration

The frontend connects to the backend API running on `http://localhost:3000`. The Vite dev server is configured to proxy `/api` requests to the backend.

### API Services

- **authService**: Handles login, signup, logout
- **jobService**: CRUD operations for job postings
- **applicationService**: CRUD operations for applications

## Routes

- `/login` - Login page (public)
- `/signup` - Signup page (public)
- `/dashboard` - User dashboard (protected)
- `/jobs` - Job listings (protected)
- `/applications` - Application management (protected)

## Authentication

The app uses JWT tokens stored in localStorage. The AuthContext provides authentication state throughout the app, and ProtectedRoute components guard routes that require authentication.

## Development Notes

- Backend must be running on port 3000 for API calls to work
- Authentication tokens are stored in localStorage
- Role-based access control is implemented for different user types

