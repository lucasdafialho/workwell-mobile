import 'react-native-gesture-handler';
import { useEffect } from 'react';
import { ActivityIndicator, Platform, View } from 'react-native';
import * as Notifications from 'expo-notifications';
import { useFonts, Inter_400Regular, Inter_500Medium, Inter_600SemiBold, Inter_700Bold } from '@expo-google-fonts/inter';
import { AppNavigator } from './src/core/navigation/AppNavigator';
import { AppProviders } from './src/core/providers/AppProviders';
import { palette } from './src/styles/theme';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
    shouldShowBanner: Platform.OS === 'ios',
    shouldShowList: Platform.OS === 'ios',
  }),
});

export default function App() {
  const [fontsLoaded] = useFonts({
    'Inter-Regular': Inter_400Regular,
    'Inter-Medium': Inter_500Medium,
    'Inter-SemiBold': Inter_600SemiBold,
    'Inter-Bold': Inter_700Bold,
  });

  useEffect(() => {
    const subscription = Notifications.addNotificationReceivedListener(() => {
      // Espaço reservado para telemetria ou analytics de notificações
    });
    return () => subscription.remove();
  }, []);

  if (!fontsLoaded) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: palette.background }}>
        <ActivityIndicator size="large" color={palette.primary} />
      </View>
    );
  }

  return (
    <AppProviders>
      <AppNavigator />
    </AppProviders>
  );
}

// Sobrescrever estilo padrão da StatusBar (apenas referência)
export const statusBarStyle = {
  backgroundColor: palette.background,
};
