import { useState } from 'react';
import { notificationService, NotificationPreferences } from '../services/modules/notificationService';
import { useUIStore } from '../store/uiStore';

export const useNotifications = () => {
  const [preferences, setPreferences] = useState<NotificationPreferences | null>(null);
  const [deviceToken, setDeviceToken] = useState<string | null>(null);
  const { setLoading, setError } = useUIStore();

  const registerForPushNotifications = async () => {
    setLoading(true);
    try {
      const token = await notificationService.registerDevice();
      setDeviceToken(token);
    } catch (error) {
      setError('Não foi possível registrar o dispositivo para notificações.');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const updatePreferences = async (payload: NotificationPreferences) => {
    setLoading(true);
    try {
      const data = await notificationService.updatePreferences(payload);
      setPreferences(data);
      return data;
    } finally {
      setLoading(false);
    }
  };

  return {
    deviceToken,
    preferences,
    registerForPushNotifications,
    updatePreferences,
  };
};
