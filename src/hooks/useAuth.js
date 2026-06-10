// hooks/useAuth.js
import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthContext } from '../context/AuthContext';

const extractError = (err) => {
  if (err?.errors?.length) return err.errors[0];
  return err?.message ?? 'Something went wrong.';
};

// ── useLogin ──────────────────────────────────────────────────────────────────
export const useLogin = () => {
  const { login }             = useAuthContext();
  const navigate              = useNavigate();
  const [error, setError]     = useState(null);
  const [loading, setLoading] = useState(false);

  const submit = useCallback(async ({ email, password }) => {
    setError(null);
    setLoading(true);
    try {
      const user = await login({ email, password });
      navigate(user.role === 'admin' ? '/admin' : '/', { replace: true });
    } catch (err) {
      setError(extractError(err));
    } finally {
      setLoading(false);
    }
  }, [login, navigate]);

  return { submit, error, loading };
};

// ── useRegister ───────────────────────────────────────────────────────────────
export const useRegister = () => {
  const { register }          = useAuthContext();
  const navigate              = useNavigate();
  const [error, setError]     = useState(null);
  const [loading, setLoading] = useState(false);

  const submit = useCallback(async ({ name, email, password, phone }) => {
    setError(null);
    setLoading(true);
    try {
      await register({ name, email, password, phone });
      navigate('/', { replace: true });
    } catch (err) {
      setError(extractError(err));
    } finally {
      setLoading(false);
    }
  }, [register, navigate]);

  return { submit, error, loading };
};

// ── useLogout ─────────────────────────────────────────────────────────────────
export const useLogout = () => {
  const { logout } = useAuthContext();
  const navigate   = useNavigate();

  const handleLogout = useCallback(async () => {
    await logout();
    navigate('/auth/login', { replace: true });
  }, [logout, navigate]);

  return { logout: handleLogout };
};

// ── useUser ───────────────────────────────────────────────────────────────────
export const useUser = () => {
  const { user, isAdmin, isLoading } = useAuthContext();
  return { user, isAdmin, isLoading, isLoggedIn: !!user };
};

// Default export
const useAuth = () => useAuthContext();
export default useAuth;