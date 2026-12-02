import axios from 'axios';
import type { InternalAxiosRequestConfig } from 'axios';
import { useAuthStore } from '@/store/useAuthStore';
import { API_BASE_URL } from './config';
import { toApiError } from './errors';
import { mockAdapter } from './mockAdapter';

interface RetriableConfig extends InternalAxiosRequestConfig {
  _retried?: boolean;
}

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
  adapter: mockAdapter,
});

apiClient.interceptors.request.use((config) => {
  config.headers.set('X-Client', 'cauce-mobile');
  const token = useAuthStore.getState().accessToken;
  if (token !== null) {
    config.headers.set('Authorization', `Bearer ${token}`);
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  async (error: unknown) => {
    if (axios.isAxiosError(error) && error.response?.status === 401 && error.config) {
      const original: RetriableConfig = error.config;
      if (original._retried !== true) {
        original._retried = true;
        try {
          const token = await useAuthStore.getState().refreshTokens();
          original.headers.set('Authorization', `Bearer ${token}`);
          return await apiClient.request(original);
        } catch (refreshError) {
          throw toApiError(refreshError);
        }
      }
    }
    throw toApiError(error);
  },
);