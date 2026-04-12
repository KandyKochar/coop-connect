import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav>
      {user?.role === "student" && <Link to="/jobs">Jobs</Link>}
      {user?.role === "employer" && <Link to="/employer">Employer</Link>}
      {user?.role === "admin" && <Link to="/admin">Admin</Link>}

      {user && <button onClick={logout}>Logout</button>}
    </nav>
  );
};

export default Navbar;