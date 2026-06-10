// context/AuthContext.jsx
// ─────────────────────────────────────────────────────────────────────────────
// No useNavigate here — avoids "useNavigate outside Router" crash.
// Navigation after login/logout is handled in the hooks that call these methods,
// where useNavigate is safely available inside the component tree.
// ─────────────────────────────────────────────────────────────────────────────

import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import authService from '../services/authService';
import { tokenStore, refreshTokenStore, setUnauthenticatedHandler } from '../utils/apiClient';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser]           = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // When apiClient detects a dead session mid-flight, clear state + hard redirect
  const handleUnauthenticated = useCallback(() => {
    setUser(null);
    tokenStore.clear();
    refreshTokenStore.clear();
    window.location.replace('/auth/login');
  }, []);

  useEffect(() => {
    setUnauthenticatedHandler(handleUnauthenticated);
  }, [handleUnauthenticated]);

  // Silently restore session from stored refresh token on every page load
  useEffect(() => {
    const restore = async () => {
      const rt = refreshTokenStore.get();
      if (!rt) { setIsLoading(false); return; }
      try {
        const { data } = await authService.refresh(rt);
        tokenStore.set(data.accessToken);
        refreshTokenStore.set(data.refreshToken);
        const profileRes = await authService.getProfile();
        setUser(profileRes.data);
      } catch (_) {
        tokenStore.clear();
        refreshTokenStore.clear();
      } finally {
        setIsLoading(false);
      }
    };
    restore();
  }, []);

  const login = useCallback(async ({ email, password }) => {
    const res = await authService.login({ email, password });
    const { user: u, accessToken, refreshToken } = res.data;
    tokenStore.set(accessToken);
    refreshTokenStore.set(refreshToken);
    setUser(u);
    return u; // caller does the navigation
  }, []);

  const register = useCallback(async ({ name, email, password, phone }) => {
    const res = await authService.register({ name, email, password, phone: phone || undefined });
    const { user: u, accessToken, refreshToken } = res.data;
    tokenStore.set(accessToken);
    refreshTokenStore.set(refreshToken);
    setUser(u);
    return u;
  }, []);

  const logout = useCallback(async () => {
    const rt = refreshTokenStore.get();
    try { if (rt) await authService.logout(rt); } catch (_) { /* best-effort */ }
    tokenStore.clear();
    refreshTokenStore.clear();
    setUser(null);
    // caller navigates
  }, []);

  return (
    <AuthContext.Provider value={{ user, isAdmin: user?.role === 'admin', isLoading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuthContext = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuthContext must be used inside <AuthProvider>');
  return ctx;
};

export default AuthContext;