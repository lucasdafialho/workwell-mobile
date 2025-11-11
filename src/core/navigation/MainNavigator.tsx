import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { MainTabs, HomeStackRoutes, CheckInStackRoutes, SupportStackRoutes, WellnessStackRoutes, AgendaStackRoutes } from './routes';
import { DashboardScreen } from '../../screens/Dashboard/DashboardScreen';
import { DailyCheckInScreen } from '../../screens/DailyCheckIn/DailyCheckInScreen';
import { ChatScreen } from '../../screens/Chat/ChatScreen';
import { WellnessScreen } from '../../screens/Wellness/WellnessScreen';
import { AgendaScreen } from '../../screens/Agenda/AgendaScreen';
import { TeamScreen } from '../../screens/Team/TeamScreen';
import { SettingsScreen } from '../../screens/Settings/SettingsScreen';
import { AboutScreen } from '../../screens/About/AboutScreen';
import { palette } from '../../styles/theme';

export type HomeStackParamList = {
  [HomeStackRoutes.Dashboard]: undefined;
  [HomeStackRoutes.Team]: undefined;
  [HomeStackRoutes.About]: undefined;
};

export type CheckInStackParamList = {
  [CheckInStackRoutes.DailyCheckIn]: undefined;
};

export type SupportStackParamList = {
  [SupportStackRoutes.Chat]: undefined;
};

export type WellnessStackParamList = {
  [WellnessStackRoutes.Wellness]: undefined;
};

export type AgendaStackParamList = {
  [AgendaStackRoutes.Agenda]: undefined;
  [AgendaStackRoutes.Settings]: undefined;
};

const HomeStack = createNativeStackNavigator<HomeStackParamList>();
const CheckInStack = createNativeStackNavigator<CheckInStackParamList>();
const SupportStack = createNativeStackNavigator<SupportStackParamList>();
const WellnessStack = createNativeStackNavigator<WellnessStackParamList>();
const AgendaStack = createNativeStackNavigator<AgendaStackParamList>();
const Tab = createBottomTabNavigator();

const HomeStackNavigator = () => (
  <HomeStack.Navigator>
    <HomeStack.Screen name={HomeStackRoutes.Dashboard} component={DashboardScreen} options={{ headerShown: false }} />
    <HomeStack.Screen name={HomeStackRoutes.Team} component={TeamScreen} options={{ title: 'Time WorkWell' }} />
    <HomeStack.Screen name={HomeStackRoutes.About} component={AboutScreen} options={{ title: 'Sobre o App' }} />
  </HomeStack.Navigator>
);

const CheckInStackNavigator = () => (
  <CheckInStack.Navigator>
    <CheckInStack.Screen name={CheckInStackRoutes.DailyCheckIn} component={DailyCheckInScreen} options={{ headerShown: false }} />
  </CheckInStack.Navigator>
);

const SupportStackNavigator = () => (
  <SupportStack.Navigator>
    <SupportStack.Screen name={SupportStackRoutes.Chat} component={ChatScreen} options={{ title: 'Assistente WorkWell' }} />
  </SupportStack.Navigator>
);

const WellnessStackNavigator = () => (
  <WellnessStack.Navigator>
    <WellnessStack.Screen name={WellnessStackRoutes.Wellness} component={WellnessScreen} options={{ title: 'Bem-estar' }} />
  </WellnessStack.Navigator>
);

const AgendaStackNavigator = () => (
  <AgendaStack.Navigator>
    <AgendaStack.Screen name={AgendaStackRoutes.Agenda} component={AgendaScreen} options={{ title: 'Agenda e Pausas' }} />
    <AgendaStack.Screen name={AgendaStackRoutes.Settings} component={SettingsScreen} options={{ title: 'Configurações' }} />
  </AgendaStack.Navigator>
);

export const MainNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: palette.primary,
        tabBarInactiveTintColor: palette.muted,
        tabBarStyle: {
          backgroundColor: palette.surface,
          borderTopWidth: 1,
          borderTopColor: palette.borderLight,
          height: 70,
          paddingBottom: 12,
          paddingTop: 12,
          paddingHorizontal: 8,
          shadowColor: '#0F172A',
          shadowOffset: { width: 0, height: -2 },
          shadowOpacity: 0.06,
          shadowRadius: 12,
          elevation: 8,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
          marginTop: 4,
        },
        tabBarIcon: ({ color, size, focused }) => {
          let iconName: keyof typeof MaterialCommunityIcons.glyphMap = 'view-dashboard-outline';

          if (route.name === MainTabs.Home) {
            iconName = focused ? 'view-dashboard' : 'view-dashboard-outline';
          } else if (route.name === MainTabs.CheckIn) {
            iconName = focused ? 'calendar-check' : 'calendar-check-outline';
          } else if (route.name === MainTabs.Support) {
            iconName = focused ? 'chat-processing' : 'chat-processing-outline';
          } else if (route.name === MainTabs.Wellness) {
            iconName = focused ? 'meditation' : 'meditation';
          } else if (route.name === MainTabs.Agenda) {
            iconName = focused ? 'calendar-clock' : 'calendar-clock';
          }

          return <MaterialCommunityIcons name={iconName} size={26} color={color} />;
        },
      })}
    >
      <Tab.Screen name={MainTabs.Home} component={HomeStackNavigator} options={{ title: 'Início' }} />
      <Tab.Screen name={MainTabs.CheckIn} component={CheckInStackNavigator} options={{ title: 'Check-in' }} />
      <Tab.Screen name={MainTabs.Support} component={SupportStackNavigator} options={{ title: 'Suporte' }} />
      <Tab.Screen name={MainTabs.Wellness} component={WellnessStackNavigator} options={{ title: 'Bem-estar' }} />
      <Tab.Screen name={MainTabs.Agenda} component={AgendaStackNavigator} options={{ title: 'Agenda' }} />
    </Tab.Navigator>
  );
};
