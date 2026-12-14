import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import {
  AUTH_CONFIG,
  clearStoredSession,
  getStoredSession,
  requestPasswordReset,
  signInAsDemoGuest,
  signInWithEmail,
  signUpWithEmail,
} from '../utils/authService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => getStoredSession());
  const [loading, setLoading] = useState(false);

  const login = useCallback(async ({ email, password }) => {
    setLoading(true);
    try {
      const sessionUser = await signInWithEmail({ email, password });
      setUser(sessionUser);
      return sessionUser;
    } finally {
      setLoading(false);
    }
  }, []);

  const signup = useCallback(async ({ name, email, password }) => {
    setLoading(true);
    try {
      const sessionUser = await signUpWithEmail({ name, email, password });
      setUser(sessionUser);
      return sessionUser;
    } finally {
      setLoading(false);
    }
  }, []);

  const loginDemoGuest = useCallback(async () => {
    setLoading(true);
    try {
      const sessionUser = await signInAsDemoGuest();
      setUser(sessionUser);
      return sessionUser;
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    clearStoredSession();
    setUser(null);
  }, []);

  const forgotPassword = useCallback(async (email) => {
    return requestPasswordReset(email);
  }, []);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      isDemoMode: AUTH_CONFIG.isDemoMode,
      loading,
      login,
      signup,
      loginDemoGuest,
      logout,
      forgotPassword,
    }),
    [user, loading, login, signup, loginDemoGuest, logout, forgotPassword]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}
