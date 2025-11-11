import { ReactNode } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { GlobalLogoutFab } from '../../components/global/GlobalLogoutFab';
import { AnimatedBackdrop } from '../../components/animated/AnimatedBackdrop';
import { Loader } from '../../components/layout/Loader';
import { ErrorOverlay } from '../../components/feedback/ErrorOverlay';

interface AppProvidersProps {
  children: ReactNode;
}

export const AppProviders = ({ children }: AppProvidersProps) => {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <StatusBar style="dark" translucent backgroundColor="transparent" />
        <AnimatedBackdrop />
        {children}
        <GlobalLogoutFab />
        <Loader />
        <ErrorOverlay />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
};
