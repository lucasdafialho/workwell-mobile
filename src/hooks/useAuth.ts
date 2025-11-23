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
      const data = await authService.login(email, password);
      setCredentials(data);
      await SecureStore.setItemAsync(STORAGE_KEYS.onboardingCompleted, 'true');
      return data.user;
    } catch (error: any) {
      const errorMessage = error?.response?.data?.message || error?.message || 'Não foi possível autenticar. Verifique suas credenciais e tente novamente.';
      setError(errorMessage);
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
      const empresaId = company ? parseInt(company, 10) : undefined;
      
      if (company && isNaN(empresaId as number)) {
        throw new Error('O ID da empresa deve ser um número válido.');
      }
      
      const data = await authService.signup(name, email, password, empresaId);
      setCredentials(data);
      await SecureStore.setItemAsync(STORAGE_KEYS.onboardingCompleted, 'true');
      completeOnboarding();
      return data.user;
    } catch (error: any) {
      const errorMessage = error?.message || error?.response?.data?.message || 'Não foi possível concluir o cadastro. Tente novamente em instantes.';
      setError(errorMessage);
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
      await SecureStore.deleteItemAsync(STORAGE_KEYS.onboardingCompleted);
    } catch (error) {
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
