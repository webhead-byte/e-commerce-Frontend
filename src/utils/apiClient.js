// utils/apiClient.js
// ─────────────────────────────────────────────────────────────────────────────
// Central fetch wrapper.
// - Injects Authorization header from in-memory access token
// - On 401, attempts one silent refresh, then retries original request
// - On second 401, clears auth state (session dead → redirect to login)
// ─────────────────────────────────────────────────────────────────────────────

const BASE_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3000/api';

// ── In-memory access token (never touches localStorage) ──────────────────────
let _accessToken = null;

export const tokenStore = {
  get()          { return _accessToken; },
  set(token)     { _accessToken = token; },
  clear()        { _accessToken = null; },
};

// ── Refresh token (localStorage — same approach your backend expects in body) ─
export const refreshTokenStore = {
  get()          { return localStorage.getItem('rt'); },
  set(token)     { localStorage.setItem('rt', token); },
  clear()        { localStorage.removeItem('rt'); },
};

// ── Callback registered by AuthContext so apiClient can trigger logout ────────
let _onUnauthenticated = null;
export const setUnauthenticatedHandler = (fn) => { _onUnauthenticated = fn; };

// ── Core request ─────────────────────────────────────────────────────────────
async function request(endpoint, options = {}, _retry = false) {
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers ?? {}),
  };

  const token = tokenStore.get();
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const res = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    headers,
    body: options.body ? JSON.stringify(options.body) : undefined,
  });

  // ── Silent refresh on 401 ─────────────────────────────────────────────────
  if (res.status === 401 && !_retry) {
    const rt = refreshTokenStore.get();
    if (rt) {
      try {
        const refreshRes = await fetch(`${BASE_URL}/auth/refresh`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ refreshToken: rt }),
        });

        if (refreshRes.ok) {
          const { data } = await refreshRes.json();
          tokenStore.set(data.accessToken);
          refreshTokenStore.set(data.refreshToken);
          // Retry original request with new token
          return request(endpoint, options, true);
        }
      } catch (_) { /* fall through to unauthenticated handler */ }
    }

    // Refresh failed or no RT — session is dead
    tokenStore.clear();
    refreshTokenStore.clear();
    _onUnauthenticated?.();
    throw { status: 401, message: 'Session expired. Please sign in again.' };
  }

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    // Normalise backend error shape: { success, message, errors? }
    throw {
      status: res.status,
      message: data.message ?? 'Something went wrong.',
      errors: data.errors ?? null,
    };
  }

  return data;
}

// ── Convenience methods ───────────────────────────────────────────────────────
const apiClient = {
  get:    (url, opts)  => request(url, { method: 'GET',    ...opts }),
  post:   (url, body)  => request(url, { method: 'POST',   body }),
  put:    (url, body)  => request(url, { method: 'PUT',    body }),
  patch:  (url, body)  => request(url, { method: 'PATCH',  body }),
  delete: (url, opts)  => request(url, { method: 'DELETE', ...opts }),
};

export default apiClient;