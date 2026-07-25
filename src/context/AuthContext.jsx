import React, { createContext, useState, useEffect, useContext } from 'react';
import authService from '../services/authService';
import { TOKEN_NAME } from '../config';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(authService.isLoggedIn());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setIsAuthenticated(authService.isLoggedIn());
    setLoading(false);
  }, []);

  const login = (token) => {
    localStorage.setItem(TOKEN_NAME, token);
    setIsAuthenticated(true);
  };

  const logout = async () => {
    try {
      await authService.logOutUser();
    } catch (e) {
      console.error('Logout error:', e);
    } finally {
      localStorage.removeItem(TOKEN_NAME);
      setIsAuthenticated(false);
    }
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
