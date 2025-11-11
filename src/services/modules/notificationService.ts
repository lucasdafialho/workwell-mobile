import * as Notifications from 'expo-notifications';
import client from '../api/client';
import { ENDPOINTS } from '../api/endpoints';
import { ENV } from '../../utils/env';

export type NotificationPreferences = {
  wellnessReminders: boolean;
  burnoutAlerts: boolean;
  digestEmail: boolean;
};

const mockPreferences: NotificationPreferences = {
  wellnessReminders: true,
  burnoutAlerts: true,
  digestEmail: false,
};

export const notificationService = {
  registerDevice: async () => {
    if (ENV.useMocks) {
      return 'expo-mock-token';
    }

    const { status } = await Notifications.requestPermissionsAsync();
    if (status !== 'granted') {
      throw new Error('Permissões de notificação não concedidas');
    }

    const pushToken = await Notifications.getExpoPushTokenAsync();
    await client.post(ENDPOINTS.notifications.registerDevice, {
      token: pushToken.data,
      platform: 'expo',
    });

    return pushToken.data;
  },
  updatePreferences: async (preferences: NotificationPreferences) => {
    if (ENV.useMocks) {
      Object.assign(mockPreferences, preferences);
      return mockPreferences;
    }
    const { data } = await client.put<NotificationPreferences>(
      ENDPOINTS.notifications.preferences,
      preferences
    );
    return data;
  },
};
