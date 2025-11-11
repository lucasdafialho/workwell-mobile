import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AuthRoutes } from './routes';
import { OnboardingScreen } from '../../screens/Onboarding/OnboardingScreen';
import { LoginScreen } from '../../screens/Auth/LoginScreen';
import { SignupScreen } from '../../screens/Auth/SignupScreen';

export type AuthStackParamList = {
  [AuthRoutes.Onboarding]: undefined;
  [AuthRoutes.Login]: undefined;
  [AuthRoutes.Signup]: undefined;
};

const Stack = createNativeStackNavigator<AuthStackParamList>();

interface AuthNavigatorProps {
  showOnboarding: boolean;
}

export const AuthNavigator = ({ showOnboarding }: AuthNavigatorProps) => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {showOnboarding ? (
        <Stack.Screen name={AuthRoutes.Onboarding} component={OnboardingScreen} />
      ) : null}
      <Stack.Screen name={AuthRoutes.Login} component={LoginScreen} />
      <Stack.Screen name={AuthRoutes.Signup} component={SignupScreen} />
    </Stack.Navigator>
  );
};
