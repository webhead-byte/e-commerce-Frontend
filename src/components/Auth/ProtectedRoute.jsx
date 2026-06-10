// components/ProtectedRoute.jsx
// ─────────────────────────────────────────────────────────────────────────────
// Wraps routes that require auth. While session is hydrating (isLoading) it
// shows nothing so there's no flash-redirect on page reload.
// ─────────────────────────────────────────────────────────────────────────────

import { Navigate, useLocation } from "react-router-dom";
import { useUser } from "../../hooks/useAuth";

const ProtectedRoute = ({ children, adminOnly = false }) => {
  const { isLoggedIn, isAdmin, isLoading } = useUser();
  const location = useLocation();

  // Still hydrating session — render nothing to prevent flash
  if (isLoading) return null;

  if (!isLoggedIn) {
    // Preserve intended destination so we can redirect back after login
    return <Navigate to="/auth/login" state={{ from: location }} replace />;
  }

  if (adminOnly && !isAdmin) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;