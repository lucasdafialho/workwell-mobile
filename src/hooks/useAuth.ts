import { useState } from 'react';
import * as SecureStore from 'expo-secure-store';
import { authService } from '../services/modules/authService';
import { useAuthStore } from '../store/authStore';
import { useUIStore } from '../store/uiStore';
import { STORAGE_KEYS } from '../utils/constants';

export const useAuth = () => {
  const { setCredentials, clearSession, completeOnboarding } = useAuthStore();
  const { setLoading, setError } = useUIStore();
  const [isAuthenticating, setIsAuthenticating] = useState(false);

  const login = async (email: string, password: string) => {
    setIsAuthenticating(true);
    setLoading(true);
    setError(null);
    try {
      const data = await authService.login({ email, password });
      setCredentials(data);
      await SecureStore.setItemAsync(STORAGE_KEYS.onboardingCompleted, 'true');
      return data.user;
    } catch (error) {
      setError('Não foi possível autenticar. Verifique suas credenciais e tente novamente.');
      throw error;
    } finally {
      setIsAuthenticating(false);
      setLoading(false);
    }
  };

  const signup = async (name: string, email: string, company: string, password: string) => {
    setIsAuthenticating(true);
    setLoading(true);
    setError(null);
    try {
      const data = await authService.signup({ name, email, company, password });
      setCredentials(data);
      await SecureStore.setItemAsync(STORAGE_KEYS.onboardingCompleted, 'true');
      completeOnboarding();
      return data.user;
    } catch (error) {
      setError('Não foi possível concluir o cadastro. Tente novamente em instantes.');
      throw error;
    } finally {
      setIsAuthenticating(false);
      setLoading(false);
    }
  };

  const logout = async () => {
    setLoading(true);
    try {
      await authService.logout();
    } finally {
      clearSession();
      setLoading(false);
    }
  };

  return {
    login,
    signup,
    logout,
    isAuthenticating,
  };
};
