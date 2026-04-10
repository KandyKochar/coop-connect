import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import Jobs from './pages/Jobs';
import Applications from './pages/Applications';
import ApplyJob from './pages/ApplyJob';
import EmployerDashboard from './pages/EmployerDashboard';
import CreateJob from './pages/CreateJob';
import ManageJobs from './pages/ManageJobs';
import Applicants from './pages/Applicants';

import './App.css';

function App() {
  return (
    <Router>
      <AuthProvider>
        <div className="app">
          <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/employer/login" element={<Login mode="employer" />} />
            <Route path="/employer/signup" element={<Signup mode="employer" />} />

            {/* Protected Routes */}
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/jobs"
              element={
                <ProtectedRoute>
                  <Jobs />
                </ProtectedRoute>
              }
            />
            
            {/* Route for Creating Jobs (Employer Only) */}
            <Route
              path="/employer/dashboard"
              element={
                <ProtectedRoute allowedRoles={['EMPLOYER']}>
                  <EmployerDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/employer/jobs/create"
              element={
                <ProtectedRoute allowedRoles={['EMPLOYER']}>
                  <CreateJob />
                </ProtectedRoute>
              }
            />
            <Route
              path="/employer/jobs/:jobId/edit"
              element={
                <ProtectedRoute allowedRoles={['EMPLOYER']}>
                  <CreateJob />
                </ProtectedRoute>
              }
            />
            <Route
              path="/employer/jobs"
              element={
                <ProtectedRoute allowedRoles={['EMPLOYER']}>
                  <ManageJobs />
                </ProtectedRoute>
              }
            />
            <Route
              path="/employer/jobs/:jobId/applicants"
              element={
                <ProtectedRoute allowedRoles={['EMPLOYER']}>
                  <Applicants />
                </ProtectedRoute>
              }
            />

            {/* Route for Applying to Jobs (Student Only) */}
            <Route
              path="/jobs/:id/apply"
              element={
                <ProtectedRoute allowedRoles={['STUDENT']}>
                  <ApplyJob />
                </ProtectedRoute>
              }
            />

            <Route
              path="/applications"
              element={
                <ProtectedRoute>
                  <Applications />
                </ProtectedRoute>
              }
            />

            {/* Default Route */}
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;
