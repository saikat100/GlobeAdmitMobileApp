import axios, { AxiosError, AxiosResponse, InternalAxiosRequestConfig } from 'axios';
import { API_BASE_URL } from '../config/env';
import { tokenStorage } from '../lib/storage';

// ─── Error Type ───────────────────────────────────────────────────────────────

export interface AppError {
  message: string;
  status: number;
  errors?: unknown[];
}

// ─── Session-expired listener ──────────────────────────────────────────────────
// The web app hard-redirects to /login on refresh failure. RN has no router
// to reach from here, so we expose a subscribable event instead — the auth
// context/navigator listens and clears state / swaps to the auth stack.

type SessionExpiredListener = () => void;
let sessionExpiredListeners: SessionExpiredListener[] = [];

export function onSessionExpired(listener: SessionExpiredListener): () => void {
  sessionExpiredListeners.push(listener);
  return () => {
    sessionExpiredListeners = sessionExpiredListeners.filter(l => l !== listener);
  };
}

function emitSessionExpired() {
  sessionExpiredListeners.forEach(l => l());
}

// ─── Axios Instance ───────────────────────────────────────────────────────────

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000,
});

// ─── Request Interceptor ──────────────────────────────────────────────────────

apiClient.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    const token = await tokenStorage.getAccessToken();
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error: AxiosError) => Promise.reject(error),
);

// ─── Refresh Token State ──────────────────────────────────────────────────────

let isRefreshing = false;
let failedRequestQueue: Array<{
  resolve: (token: string) => void;
  reject: (error: AppError) => void;
}> = [];

function processQueue(error: AppError | null, token: string | null = null): void {
  failedRequestQueue.forEach(({ resolve, reject }) => {
    if (error) {
      reject(error);
    } else if (token) {
      resolve(token);
    }
  });
  failedRequestQueue = [];
}

// ─── Response Interceptor ─────────────────────────────────────────────────────
// The backend's authenticateToken middleware returns 403 (not 401) for a
// bad/expired Bearer token on the common path, while the global error
// handler emits 401 for JWT errors bubbling up elsewhere. Treat both as
// "try a token refresh" signals.

apiClient.interceptors.response.use(
  (response: AxiosResponse) => response,
  async (error: AxiosError<{ message?: string; errors?: unknown[] }>) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & {
      _retry?: boolean;
    };

    const status = error.response?.status;
    const url = originalRequest?.url ?? '';
    const isPublicAuthEndpoint =
      url.includes('/auth/login') || url.includes('/auth/register') || url.includes('/auth/refresh');
    const isAuthError = status === 401 || status === 403;

    if (isAuthError && originalRequest && !originalRequest._retry && !isPublicAuthEndpoint) {
      const refreshToken = await tokenStorage.getRefreshToken();

      if (!refreshToken) {
        await tokenStorage.clearTokens();
        emitSessionExpired();
        return Promise.reject(buildAppError(error));
      }

      if (isRefreshing) {
        return new Promise<AxiosResponse>((resolve, reject) => {
          failedRequestQueue.push({
            resolve: (token: string) => {
              if (originalRequest.headers) {
                originalRequest.headers.Authorization = `Bearer ${token}`;
              }
              resolve(apiClient(originalRequest));
            },
            reject,
          });
        });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        const response = await axios.post<{
          success: boolean;
          data?: { accessToken: string };
        }>(
          `${API_BASE_URL}/auth/refresh`,
          { refreshToken },
          { headers: { 'Content-Type': 'application/json' } },
        );

        const newToken = response.data.data?.accessToken;
        if (!newToken) throw new Error('No access token returned from refresh');

        await tokenStorage.setAccessToken(newToken);

        if (originalRequest.headers) {
          originalRequest.headers.Authorization = `Bearer ${newToken}`;
        }

        processQueue(null, newToken);
        return apiClient(originalRequest);
      } catch (refreshError) {
        const appErr = buildAppError(
          refreshError as AxiosError<{ message?: string; errors?: unknown[] }>,
        );
        processQueue(appErr, null);
        await tokenStorage.clearTokens();
        emitSessionExpired();
        return Promise.reject(appErr);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(buildAppError(error));
  },
);

// ─── Error Normalizer ─────────────────────────────────────────────────────────

function buildAppError(error: AxiosError<{ message?: string; errors?: unknown[] }>): AppError {
  const status = error.response?.status ?? 0;
  const message = error.response?.data?.message ?? error.message ?? 'An unexpected error occurred';
  const errors = error.response?.data?.errors;

  return { message, status, ...(errors ? { errors } : {}) };
}

export default apiClient;
