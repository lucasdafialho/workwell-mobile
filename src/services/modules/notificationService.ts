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

    try {
      const { status } = await Notifications.requestPermissionsAsync();
      if (status !== 'granted') {
        return 'expo-mock-token';
      }

      const pushToken = await Notifications.getExpoPushTokenAsync();

      try {
        await client.post(ENDPOINTS.notifications.registerDevice, {
          token: pushToken.data,
          platform: 'expo',
        });
      } catch (error) {
      }

      return pushToken.data;
    } catch (error) {
      return 'expo-mock-token';
    }
  },
  updatePreferences: async (preferences: NotificationPreferences) => {
    if (ENV.useMocks) {
      Object.assign(mockPreferences, preferences);
      return mockPreferences;
    }

    try {
      const { data } = await client.put<NotificationPreferences>(
        ENDPOINTS.notifications.preferences,
        preferences
      );
      return data;
    } catch (error) {
      Object.assign(mockPreferences, preferences);
      return mockPreferences;
    }
  },
};
