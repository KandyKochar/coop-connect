import { BrowserRouter as Router, Routes, Route, Navigate, Outlet } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";

// Components
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import EmployerLayout from "./components/EmployerLayout";

// Pages
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import AdminDashboard from "./pages/AdminDashboard";
import EmployerDashboard from "./pages/EmployerDashboard";
import Jobs from "./pages/Jobs";
import Applications from "./pages/Applications";
import ApplyJob from "./pages/ApplyJob";
import CreateJob from "./pages/CreateJob";
import ManageJobs from "./pages/ManageJobs";
import Applicants from "./pages/Applicants";
import Profile from "./pages/Profile";
import ManageDocuments from "./pages/ManageDocuments";
import "./App.css";

const AuthenticatedLayout = () => {
  const { user, loading } = useAuth();
  
  if (loading) return <div className="loading">Loading...</div>;
  if (!user) return <Navigate to="/login" replace />;

  const isEmployer = user.role === 'EMPLOYER';

  if (isEmployer) {
    return <Outlet />; 
  }

  return (
    <div className="app-container">
      <Navbar />
      <main className="main-content">
        <Outlet /> 
      </main>
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          
          <Route element={<AuthenticatedLayout />}>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/profile" element={<Profile />} />
            
            <Route path="/documents" element={
              <ProtectedRoute allowedRoles={["STUDENT"]}>
                <ManageDocuments />
              </ProtectedRoute>
            } />

            <Route path="/jobs" element={<Jobs />} />
            <Route path="/jobs/:id/apply" element={
              <ProtectedRoute allowedRoles={["STUDENT"]}>
                <ApplyJob />
              </ProtectedRoute>
            } />
            <Route path="/applications" element={<Applications />} />

            <Route path="/admin" element={
              <ProtectedRoute allowedRoles={["ADMIN"]}>
                <AdminDashboard />
              </ProtectedRoute>
            } />

            <Route path="/employer/dashboard" element={<ProtectedRoute allowedRoles={["EMPLOYER"]}><EmployerDashboard /></ProtectedRoute>} />
            <Route path="/employer/jobs/create" element={<ProtectedRoute allowedRoles={["EMPLOYER"]}><CreateJob /></ProtectedRoute>} />
            <Route path="/employer/jobs/:jobId/edit" element={<ProtectedRoute allowedRoles={["EMPLOYER"]}><CreateJob /></ProtectedRoute>} />
            <Route path="/employer/jobs" element={<ProtectedRoute allowedRoles={["EMPLOYER"]}><ManageJobs /></ProtectedRoute>} />
            <Route path="/employer/jobs/:jobId/applicants" element={<ProtectedRoute allowedRoles={["EMPLOYER"]}><Applicants /></ProtectedRoute>} />
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;