import { createContext, useContext, useEffect, useState } from 'react';
import Keycloak from 'keycloak-js';
import authService from '../services/authService';
import { loginUser } from "../api/api";

const AuthContext = createContext(null);

const keycloak = new Keycloak({
  url: import.meta.env.VITE_KC_URL || 'http://localhost:8080',
  realm: import.meta.env.VITE_KC_REALM || 'coop-tracker-realm',
  clientId: import.meta.env.VITE_KC_CLIENT_ID || 'coop-tracker-app'
});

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
          const savedUser = localStorage.getItem('user');
          if (savedUser) {
            setUser(JSON.parse(savedUser));
          }
        }
      } catch (e) {
        console.error("Authentication Initialization Error:", e);
      } finally {
        setLoading(false);
      }
    };
    initAuth();
  }, []);

  const loginWithKeycloak = () => keycloak.login();

  const signup = async (userData) => {
    const data = await authService.signup(userData);
    return data;
  };

  const login = async (credentials) => {
    try {
      const data = await loginUser(credentials);
      
      const localUser = {
        id: data.user.id || data.user._id,
        name: data.user.name || data.user.full_name || data.user.email,
        role: data.user.role,
        isKeycloak: false
      };

      localStorage.setItem("authToken", data.token);
      localStorage.setItem("user", JSON.stringify(localUser));

      setUser(localUser);
      return data;
    } catch (error) {
      throw error;
    }
  };

  const logout = () => {
    if (user?.isKeycloak) {
      keycloak.logout({ redirectUri: window.location.origin + '/login' });
    } else {
      authService.logout();
    }
    
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, loginWithKeycloak, loading, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);