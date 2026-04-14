import { createContext, useContext, useEffect, useState } from 'react';
import Keycloak from 'keycloak-js';
import authService from '../services/authService';
import { loginUser } from "../api/api";

// Create React context for authentication
const AuthContext = createContext(null);

// Initialize Keycloak client
const keycloak = new Keycloak({
  url: 'http://localhost:8080',
  realm: 'coop-tracker-realm',
  clientId: 'coop-tracker-app'
});

// Provider component to wrap the app and manage authentication state
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initAuth = async () => {
      try {
        const authenticated = await keycloak.init({ onLoad: 'check-sso' });
        if (authenticated) {
          const kcUser = {
            id: keycloak.tokenParsed.sub,
            name: keycloak.tokenParsed.preferred_username,
            role: keycloak.realmAccess?.roles.includes('EMPLOYER') ? 'EMPLOYER' : 'STUDENT',
            isKeycloak: true
          };
          localStorage.setItem('authToken', keycloak.token);
          setUser(kcUser);
        } else {
          // Check for local user session
          const localUser = JSON.parse(localStorage.getItem('user'));
          if (localUser) setUser(localUser);
        }
      } catch (e) {
        console.error("KC Init Error", e);
      } finally {
        setLoading(false);
      }
    };
    initAuth();
  }, []);

  // Trigger Keycloak login
  const loginWithKeycloak = () => keycloak.login();

  const signup = async (userData) => {
    const data = await authService.signup(userData);
    return data;
  };

  // Local login
  const login = async (credentials) => {
  const data = await loginUser(credentials);

  localStorage.setItem("token", data.token);
  localStorage.setItem("role", data.user.role);

  setUser({
    token: data.token,
    role: data.user.role
  });

  return data;
};

  // Logout handling for both Keycloak and local users
  const logout = () => {
    if (user?.isKeycloak) {
      keycloak.logout({ redirectUri: window.location.origin + '/login' });
    } else {
      authService.logout();
    }
    setUser(null);
    localStorage.removeItem('authToken');
  };
  // Return authentication state and actions to child components
  return (
    <AuthContext.Provider value={{ user, login, signup, logout, loginWithKeycloak, loading, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook to access auth context
export const useAuth = () => useContext(AuthContext);