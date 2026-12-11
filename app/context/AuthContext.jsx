
"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

import api from "../lib/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const refreshAuth = useCallback(async () => {
    try {
      const response = await api.get("/api/auth/status/");

      if (response.data.authenticated) {
        setUser(response.data.user);
        return response.data.user;
      }

      setUser(null);
      return null;
    } catch (error) {
      setUser(null);
      return null;
    }
  }, []);

  // Check the existing admin session on page load.
  useEffect(() => {
    const initializeAuth = async () => {
      await refreshAuth();
      setLoading(false);
    };

    initializeAuth();
  }, [refreshAuth]);

  // Admin login.
  const login = async (email, password) => {
    await api.post("/api/auth/login/", {
      email,
      password,
    });

    const authenticatedUser = await refreshAuth();

    if (!authenticatedUser) {
      throw new Error("Unable to verify your login session.");
    }

    return authenticatedUser;
  };

  // Admin logout.
  const logout = async () => {
    try {
      await api.post("/api/auth/logout/");
    } finally {
      setUser(null);
    }
  };

  const value = {
    user,
    loading,
    isAuthenticated: Boolean(user),
    login,
    logout,
    refreshAuth,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}
