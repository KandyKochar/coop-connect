import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import Jobs from './pages/Jobs';
import Applications from './pages/Applications';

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
              path="/jobs/create"
              element={
                <ProtectedRoute allowedRoles={['EMPLOYER']}>
                   {/* Replace "Jobs" with a CreateJob component once it's built */}
                  <Jobs /> 
                </ProtectedRoute>
              }
            />

            {/* Route for Applying to Jobs (Student Only) */}
            <Route
              path="/jobs/:id/apply"
              element={
                <ProtectedRoute allowedRoles={['STUDENT']}>
                   {/* Replace "Applications" with an ApplyForm component once it's built */}
                  <Applications /> 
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