import React, { createContext, useContext, useState, useEffect } from 'react';
import authService from '../services/authService';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchUser = async () => {
    try {
      const userData = await authService.getCurrentUser();
      setUser(userData);
      return userData;
    } catch (error) {
      setUser(null);
      return null;
    }
  };

  useEffect(() => {
    const checkUserStatus = async () => {
      await fetchUser();
      setLoading(false);
    };

    checkUserStatus();
  }, []);

  const loginWithGoogle = () => {
    // Redirect to backend Google OAuth endpoint
    window.location.href = 'http://localhost:5000/auth/google';
  };

  const loginWithFacebook = () => {
    // Redirect to backend Facebook OAuth endpoint
    window.location.href = 'http://localhost:5000/auth/facebook';
  };

  const logout = async () => {
    try {
      await authService.logout();
      setUser(null);
    } catch (error) {
      console.error('Logout failed:', error);
      // Even if there's an error, clear user state and redirect
      setUser(null);
      window.location.href = '/login';
    }
  };

  const value = {
    user,
    loginWithGoogle,
    loginWithFacebook,
    logout,
    loading,
    fetchUser
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};