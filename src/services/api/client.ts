import axios, { AxiosError } from 'axios';
import * as SecureStore from 'expo-secure-store';
import { ENV } from '../../utils/env';
import { STORAGE_KEYS } from '../../utils/constants';
import { useAuthStore } from '../../store/authStore';

type RefreshResponse = {
  accessToken: string;
  refreshToken: string;
};

const client = axios.create({
  baseURL: ENV.apiUrl,
  timeout: 10000,
});

client.interceptors.request.use(async (config) => {
  const token =
    useAuthStore.getState().accessToken ??
    (await SecureStore.getItemAsync(STORAGE_KEYS.accessToken));

  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

client.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as (typeof error.config & { _retry?: boolean });
    const refreshToken =
      useAuthStore.getState().refreshToken ??
      (await SecureStore.getItemAsync(STORAGE_KEYS.refreshToken));

    if (error.response?.status === 401 && refreshToken && originalRequest && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshResponse = await client.post<RefreshResponse>('/auth/refresh', {
          refreshToken,
        });

        const { accessToken: newAccessToken, refreshToken: newRefreshToken } = refreshResponse.data;
        const currentUser = useAuthStore.getState().user;

        if (currentUser) {
          useAuthStore.getState().setCredentials({
            user: currentUser,
            accessToken: newAccessToken,
            refreshToken: newRefreshToken,
          });
        }

        await SecureStore.setItemAsync(STORAGE_KEYS.accessToken, newAccessToken);
        await SecureStore.setItemAsync(STORAGE_KEYS.refreshToken, newRefreshToken);

        if (originalRequest.headers) {
          originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
        }

        return client(originalRequest);
      } catch (refreshError) {
        useAuthStore.getState().clearSession();
        await SecureStore.deleteItemAsync(STORAGE_KEYS.accessToken);
        await SecureStore.deleteItemAsync(STORAGE_KEYS.refreshToken);
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export default client;
