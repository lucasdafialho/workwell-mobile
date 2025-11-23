import { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import * as SecureStore from 'expo-secure-store';
import { NavigationContainer } from '@react-navigation/native';
import { AuthNavigator } from './AuthNavigator';
import { MainNavigator } from './MainNavigator';
import { useAuthStore } from '../../store/authStore';
import { navigationTheme } from '../../styles/navigationTheme';
import { STORAGE_KEYS } from '../../utils/constants';
import { authService } from '../../services/modules/authService';
import { palette } from '../../styles/theme';

export const AppNavigator = () => {
  const user = useAuthStore((state) => state.user);
  const isOnboardingComplete = useAuthStore((state) => state.isOnboardingComplete);
  const setCredentials = useAuthStore((state) => state.setCredentials);
  const clearSession = useAuthStore((state) => state.clearSession);
  const markOnboarding = useAuthStore((state) => state.completeOnboarding);

  const [isBootstrapping, setIsBootstrapping] = useState(true);

  useEffect(() => {
    const bootstrap = async () => {
      try {
        const onboardingFlag = await SecureStore.getItemAsync(STORAGE_KEYS.onboardingCompleted);
        if (onboardingFlag === 'true') {
          markOnboarding();
        }

        const [accessToken, refreshToken] = await Promise.all([
          SecureStore.getItemAsync(STORAGE_KEYS.accessToken),
          SecureStore.getItemAsync(STORAGE_KEYS.refreshToken),
        ]);

        if (accessToken && refreshToken && accessToken.trim() !== '' && refreshToken.trim() !== '') {
          try {
            const profile = await authService.me();
            if (profile && profile.id) {
              setCredentials({ user: profile, accessToken, refreshToken });
            } else {
              throw new Error('Invalid user profile');
            }
          } catch (error) {
            await SecureStore.deleteItemAsync(STORAGE_KEYS.accessToken);
            await SecureStore.deleteItemAsync(STORAGE_KEYS.refreshToken);
            await SecureStore.deleteItemAsync(STORAGE_KEYS.onboardingCompleted);
            clearSession();
          }
        } else {
          clearSession();
        }
      } catch (error) {
        clearSession();
      } finally {
        setIsBootstrapping(false);
      }
    };

    bootstrap();
  }, [clearSession, markOnboarding, setCredentials]);

  if (isBootstrapping) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' }}>
        <ActivityIndicator size="large" color={palette.primary} />
      </View>
    );
  }

  return (
    <NavigationContainer theme={navigationTheme}>
      {user ? <MainNavigator /> : <AuthNavigator showOnboarding={!isOnboardingComplete} />}
    </NavigationContainer>
  );
};
