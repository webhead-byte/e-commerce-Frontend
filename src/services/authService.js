// services/authService.js
// ─────────────────────────────────────────────────────────────────────────────
// Thin layer that maps to backend /auth routes.
// AuthContext and hooks import from here — pages never call apiClient directly.
// ─────────────────────────────────────────────────────────────────────────────

import apiClient from '../utils/apiClient';

const authService = {
  /**
   * POST /auth/register
   * Body: { name, email, password, phone? }
   * Returns: { user, accessToken, refreshToken }
   */
  register(payload) {
    return apiClient.post('/auth/register', payload);
  },

  /**
   * POST /auth/login
   * Body: { email, password }
   * Returns: { user, accessToken, refreshToken }
   */
  login(payload) {
    return apiClient.post('/auth/login', payload);
  },

  /**
   * POST /auth/logout
   * Body: { refreshToken }
   * No auth header needed (removed from middleware)
   */
  logout(refreshToken) {
    return apiClient.post('/auth/logout', { refreshToken });
  },

  /**
   * POST /auth/refresh
   * Body: { refreshToken }
   * Returns: { accessToken, refreshToken }
   */
  refresh(refreshToken) {
    return apiClient.post('/auth/refresh', { refreshToken });
  },

  /**
   * GET /auth/profile
   * Requires: Authorization header (injected by apiClient)
   * Returns: user object
   */
  getProfile() {
    return apiClient.get('/auth/profile');
  },
};

export default authService;