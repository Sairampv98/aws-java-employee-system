import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [authToken, setAuthToken] = useState(() => localStorage.getItem('auth_token'));
  const [username, setUsername] = useState(() => localStorage.getItem('auth_username'));

  useEffect(() => {
    const token = localStorage.getItem('auth_token');
    const user = localStorage.getItem('auth_username');
    setAuthToken(token);
    setUsername(user);
  }, []);

  const login = useCallback((token, user) => {
    localStorage.setItem('auth_token', token);
    localStorage.setItem('auth_username', user);
    setAuthToken(token);
    setUsername(user);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('auth_username');
    setAuthToken(null);
    setUsername(null);
  }, []);

  const value = {
    isAuthenticated: Boolean(authToken),
    authToken,
    username,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
