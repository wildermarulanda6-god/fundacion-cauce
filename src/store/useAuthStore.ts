import { create } from 'zustand';
import { loginRequest, meRequest, refreshRequest, registerRequest } from '@/api/authApi';
import { queryPersister } from '@/api/persister';
import { queryClient } from '@/api/queryClient';
import { clearTokens, loadTokens, saveTokens } from '@/storage/secureTokens';
import type { AuthUser, LoginInput, RegisterInput } from '@/types';

type AuthStatus = 'loading' | 'signedOut' | 'signedIn';

interface AuthState {
  status: AuthStatus;
  user: AuthUser | null;
  accessToken: string | null;
  refreshToken: string | null;
  restoreSession: () => Promise<void>;
  login: (input: LoginInput) => Promise<void>;
  register: (input: RegisterInput) => Promise<void>;
  refreshTokens: () => Promise<string>;
  logout: () => Promise<void>;
}

// Si varias peticiones reciben 401 a la vez, comparten un único refresco.
let refreshInFlight: Promise<string> | null = null;

export const useAuthStore = create<AuthState>()((set, get) => ({
  status: 'loading',
  user: null,
  accessToken: null,
  refreshToken: null,

  restoreSession: async () => {
    const stored = await loadTokens();
    if (stored === null) {
      set({ status: 'signedOut' });
      return;
    }
    set({ accessToken: stored.accessToken, refreshToken: stored.refreshToken });
    try {
      const token = await get().refreshTokens();
      const user = await meRequest(token);
      set({ user, status: 'signedIn' });
    } catch {
      await get().logout();
    }
  },

  login: async (input) => {
    const session = await loginRequest(input);
    await saveTokens(session);
    set({
      user: session.user,
      accessToken: session.accessToken,
      refreshToken: session.refreshToken,
      status: 'signedIn',
    });
  },

  register: async (input) => {
    const session = await registerRequest(input);
    await saveTokens(session);
    set({
      user: session.user,
      accessToken: session.accessToken,
      refreshToken: session.refreshToken,
      status: 'signedIn',
    });
  },

  refreshTokens: async () => {
    if (refreshInFlight === null) {
      refreshInFlight = (async () => {
        const current = get().refreshToken;
        if (current === null) {
          throw new Error('Sesión expirada');
        }
        const tokens = await refreshRequest(current);
        await saveTokens(tokens);
        set({ accessToken: tokens.accessToken, refreshToken: tokens.refreshToken });
        return tokens.accessToken;
      })();
    }
    try {
      return await refreshInFlight;
    } catch (error) {
      await get().logout();
      throw error instanceof Error ? error : new Error('Sesión expirada');
    } finally {
      refreshInFlight = null;
    }
  },

  logout: async () => {
    await clearTokens();
    set({ user: null, accessToken: null, refreshToken: null, status: 'signedOut' });
    queryClient.clear();
    await queryPersister.removeClient();
  },
}));