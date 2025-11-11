const getEnv = (key: string, fallback?: string) => {
  const value = process.env[key] ?? (globalThis as any)?.expo?.env?.[key];
  if (value !== undefined) {
    return value;
  }
  if (fallback === undefined) {
    console.warn(`Environment variable ${key} is not defined.`);
  }
  return fallback;
};

const getBooleanEnv = (key: string, fallback = false) => {
  const value = getEnv(key);
  if (value === undefined) {
    return fallback;
  }
  return value === 'true';
};

export const ENV = {
  apiUrl: getEnv('EXPO_PUBLIC_API_URL', 'https://api.workwell.example.com'),
  realtimeUrl: getEnv('EXPO_PUBLIC_REALTIME_URL', 'wss://ws.workwell.example.com'),
  useMocks: getBooleanEnv('EXPO_PUBLIC_USE_MOCKS', true),
};
