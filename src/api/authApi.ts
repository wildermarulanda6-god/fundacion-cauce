import axios from 'axios';
import type { AuthSession, AuthTokens, AuthUser, LoginInput, RegisterInput } from '@/types';
import { API_BASE_URL } from './config';
import { toApiError } from './errors';
import { mockAdapter } from './mockAdapter';

// Instancia sin interceptores: login, registro, refresh y /auth/me no deben disparar un refresco.
const authClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
  adapter: mockAdapter,
});

export async function loginRequest(input: LoginInput): Promise<AuthSession> {
  try {
    const response = await authClient.post<AuthSession>('/auth/login', input);
    return response.data;
  } catch (error) {
    throw toApiError(error);
  }
}

export async function registerRequest(input: RegisterInput): Promise<AuthSession> {
  try {
    const response = await authClient.post<AuthSession>('/auth/register', input);
    return response.data;
  } catch (error) {
    throw toApiError(error);
  }
}

export async function refreshRequest(refreshToken: string): Promise<AuthTokens> {
  try {
    const response = await authClient.post<AuthTokens>('/auth/refresh', { refreshToken });
    return response.data;
  } catch (error) {
    throw toApiError(error);
  }
}

export async function meRequest(accessToken: string): Promise<AuthUser> {
  try {
    const response = await authClient.get<AuthUser>('/auth/me', {
      headers: { Authorization: `Bearer ${accessToken}` },
    });
    return response.data;
  } catch (error) {
    throw toApiError(error);
  }
}