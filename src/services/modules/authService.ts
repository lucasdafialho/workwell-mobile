import * as SecureStore from 'expo-secure-store';
import client from '../api/client';
import { ENDPOINTS } from '../api/endpoints';
import { STORAGE_KEYS } from '../../utils/constants';
import { UserProfile } from '../../store/authStore';

type LoginPayload = {
  email: string;
  senha: string;
};

type SignupPayload = {
  nome: string;
  email: string;
  senha: string;
  empresaId?: number;
  departamento?: string;
  cargo?: string;
};

type AuthResponse = {
  token: string;
  refreshToken: string;
  expiresIn: number;
};

type RefreshResponse = {
  token: string;
  refreshToken: string;
};

export const authService = {
  login: async (email: string, password: string) => {
    try {
      const payload: LoginPayload = { email, senha: password };
      const { data } = await client.post<AuthResponse>(ENDPOINTS.auth.login, payload);

      const user: UserProfile = {
        id: 'user-from-token',
        name: email.split('@')[0],
        email,
        company: 'WorkWell',
        role: 'employee',
      };

      await persistTokens(data.token, data.refreshToken);
      return { user, accessToken: data.token, refreshToken: data.refreshToken };
    } catch (error: any) {
      throw error;
    }
  },

  signup: async (nome: string, email: string, senha: string, empresaId?: number) => {
    try {
      const payload: SignupPayload = { nome, email, senha };
      
      if (empresaId !== undefined && empresaId !== null) {
        payload.empresaId = empresaId;
      }

      const { data } = await client.post<AuthResponse>(ENDPOINTS.auth.signup, payload);

      const user: UserProfile = {
        id: 'user-from-token',
        name: nome,
        email,
        company: 'WorkWell',
        role: 'employee',
      };

      await persistTokens(data.token, data.refreshToken);
      return { user, accessToken: data.token, refreshToken: data.refreshToken };
    } catch (error: any) {

      let errorMessage = error?.message;

      if (error?.response?.data) {
        const apiError = error.response.data;
        
        if (apiError.errors && typeof apiError.errors === 'object') {
          const errorKeys = Object.keys(apiError.errors);
          const errorMessages: string[] = [];
          
          errorKeys.forEach((key) => {
            const fieldErrors = apiError.errors[key];
            if (Array.isArray(fieldErrors)) {
              fieldErrors.forEach((err: string) => {
                if (key === 'EmpresaId') {
                  errorMessages.push('É necessário informar um ID de empresa válido. Entre em contato com o administrador.');
                } else {
                  errorMessages.push(`${key}: ${err}`);
                }
              });
            }
          });
          
          if (errorMessages.length > 0) {
            errorMessage = errorMessages.join(' ');
          }
        } else if (apiError.message) {
          errorMessage = apiError.message;
        } else if (typeof apiError === 'string') {
          errorMessage = apiError;
        } else if (apiError.title) {
          errorMessage = apiError.title;
        }
      }

      if (!errorMessage || errorMessage === 'One or more validation errors occurred.') {
        errorMessage = 'Não foi possível concluir o cadastro. Verifique os dados e tente novamente.';
      }

      const signupError = new Error(errorMessage);
      (signupError as any).response = error?.response;
      throw signupError;
    }
  },

  me: async () => {
    const token = await SecureStore.getItemAsync(STORAGE_KEYS.accessToken);
    if (!token || token.trim() === '') {
      throw new Error('No token found');
    }

    try {
      const checkInsResponse = await client.get(ENDPOINTS.checkIns.me);
      
      if (checkInsResponse?.data) {
        const checkInsData = checkInsResponse.data;
        let userData: any = {};
        
        if (checkInsData.data && checkInsData.data.length > 0) {
          const firstCheckIn = checkInsData.data[0];
          userData = {
            id: firstCheckIn.usuarioId?.toString() || 'user-from-api',
            name: firstCheckIn.usuarioNome || 'Usuário',
            email: 'user@workwell.com',
            company: 'WorkWell',
            role: 'employee' as UserProfile['role'],
          };
        } else {
          userData = {
            id: 'user-from-api',
            name: 'Usuário',
            email: 'user@workwell.com',
            company: 'WorkWell',
            role: 'employee' as UserProfile['role'],
          };
        }
        
        const user: UserProfile = {
          id: userData.id,
          name: userData.name,
          email: userData.email,
          company: userData.company,
          role: userData.role,
        };
        
        return user;
      }
      
      throw new Error('Invalid response from API');
    } catch (error: any) {
      if (error?.response?.status === 401 || error?.response?.status === 403) {
        throw new Error('Token inválido ou expirado');
      }
      throw new Error('Failed to validate token');
    }
  },

  logout: async () => {
    try {
      await client.post(ENDPOINTS.auth.logout);
    } catch (error) {
    } finally {
      await SecureStore.deleteItemAsync(STORAGE_KEYS.accessToken);
      await SecureStore.deleteItemAsync(STORAGE_KEYS.refreshToken);
      await SecureStore.deleteItemAsync(STORAGE_KEYS.onboardingCompleted);
    }
  },
};

const persistTokens = async (accessToken: string, refreshToken: string) => {
  await SecureStore.setItemAsync(STORAGE_KEYS.accessToken, accessToken);
  await SecureStore.setItemAsync(STORAGE_KEYS.refreshToken, refreshToken);
};
