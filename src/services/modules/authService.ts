import * as SecureStore from 'expo-secure-store';
import client from '../api/client';
import { ENDPOINTS } from '../api/endpoints';
import { STORAGE_KEYS } from '../../utils/constants';
import { UserProfile } from '../../store/authStore';
import { ENV } from '../../utils/env';

type LoginPayload = {
  email: string;
  password: string;
};

type SignupPayload = {
  name: string;
  email: string;
  company: string;
  password: string;
  role?: string;
};

type AuthResponse = {
  user: UserProfile;
  accessToken: string;
  refreshToken: string;
};

const mockDelay = async <T>(result: T, delay = 350): Promise<T> =>
  new Promise((resolve) => setTimeout(() => resolve(result), delay));

const mockUser: UserProfile = {
  id: 'demo-user',
  name: 'Demo Colaborador',
  email: 'demo@workwell.com',
  company: 'WorkWell Labs',
  role: 'employee',
  department: 'Operações',
};

export const authService = {
  login: async (payload: LoginPayload) => {
    if (ENV.useMocks) {
      if (payload.email === 'demo@workwell.com' && payload.password === 'workwell123') {
        const response: AuthResponse = {
          user: mockUser,
          accessToken: 'mock-access-token',
          refreshToken: 'mock-refresh-token',
        };
        await persistTokens(response.accessToken, response.refreshToken);
        return mockDelay(response);
      }
      throw new Error('Credenciais inválidas. Utilize demo@workwell.com e workwell123.');
    }

    const { data } = await client.post<AuthResponse>(ENDPOINTS.auth.login, payload);
    await persistTokens(data.accessToken, data.refreshToken);
    return data;
  },
  signup: async (payload: SignupPayload) => {
    if (ENV.useMocks) {
      const response: AuthResponse = {
        user: {
          id: 'mock-signup-user',
          name: payload.name,
          email: payload.email,
          company: payload.company,
          role: (payload.role as UserProfile['role']) ?? 'employee',
          department: 'Onboarding',
        },
        accessToken: 'mock-access-token',
        refreshToken: 'mock-refresh-token',
      };
      await persistTokens(response.accessToken, response.refreshToken);
      return mockDelay(response);
    }

    const { data } = await client.post<AuthResponse>(ENDPOINTS.auth.signup, payload);
    await persistTokens(data.accessToken, data.refreshToken);
    return data;
  },
  me: async () => {
    if (ENV.useMocks) {
      return mockDelay(mockUser);
    }
    const { data } = await client.get<UserProfile>(ENDPOINTS.auth.me);
    return data;
  },
  logout: async () => {
    await SecureStore.deleteItemAsync(STORAGE_KEYS.accessToken);
    await SecureStore.deleteItemAsync(STORAGE_KEYS.refreshToken);
  },
};

const persistTokens = async (accessToken: string, refreshToken: string) => {
  await SecureStore.setItemAsync(STORAGE_KEYS.accessToken, accessToken);
  await SecureStore.setItemAsync(STORAGE_KEYS.refreshToken, refreshToken);
};
