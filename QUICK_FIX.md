# Quick Fix - Login não funciona

## Problema

O arquivo `.env` não está sendo carregado pelo Expo automaticamente.

## Solução Rápida

### Opção 1: Usar `app.config.js` (Recomendado)

1. Renomeie `app.json` para `app.config.js`:

```bash
cd c:\workwell\workwell-mobile
move app.json app.config.js
```

2. Edite `app.config.js` e adicione:

```javascript
module.exports = {
  expo: {
    name: 'workwell-mobile',
    slug: 'workwell-mobile',
    version: '1.0.0',
    orientation: 'portrait',
    icon: './assets/icon.png',
    userInterfaceStyle: 'light',
    newArchEnabled: true,
    splash: {
      image: './assets/splash-icon.png',
      resizeMode: 'contain',
      backgroundColor: '#ffffff',
    },
    ios: {
      supportsTablet: true,
    },
    android: {
      adaptiveIcon: {
        foregroundImage: './assets/adaptive-icon.png',
        backgroundColor: '#ffffff',
      },
      edgeToEdgeEnabled: true,
      predictiveBackGestureEnabled: false,
    },
    web: {
      favicon: './assets/favicon.png',
    },
    plugins: ['expo-secure-store', 'expo-font'],
    extra: {
      apiUrl: process.env.EXPO_PUBLIC_API_URL || 'https://webapp-workwell-558424.azurewebsites.net/api/v1',
      useMocks: process.env.EXPO_PUBLIC_USE_MOCKS === 'true',
      realtimeUrl: process.env.EXPO_PUBLIC_REALTIME_URL || 'wss://webapp-workwell-558424.azurewebsites.net/ws',
    },
  },
};
```

3. Atualize `src/utils/env.ts`:

```typescript
import Constants from 'expo-constants';

const getEnv = (key: string, fallback?: string) => {
  // Tenta ler de Constants.expoConfig.extra primeiro
  const value = Constants.expoConfig?.extra?.[key.replace('EXPO_PUBLIC_', '')] ??
                process.env[key] ??
                (globalThis as any)?.expo?.env?.[key];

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
  return value === 'true' || value === true;
};

export const ENV = {
  apiUrl: getEnv('EXPO_PUBLIC_API_URL', 'https://webapp-workwell-558424.azurewebsites.net/api/v1'),
  realtimeUrl: getEnv('EXPO_PUBLIC_REALTIME_URL', 'wss://webapp-workwell-558424.azurewebsites.net/ws'),
  useMocks: getBooleanEnv('EXPO_PUBLIC_USE_MOCKS', false), // false por padrão!
};

// Log environment configuration on load
console.log('🌍 Environment Configuration:');
console.log('  API URL:', ENV.apiUrl);
console.log('  Use Mocks:', ENV.useMocks);
console.log('  Realtime URL:', ENV.realtimeUrl);
```

### Opção 2: Hardcode temporário (Mais Rápido)

Edite diretamente `src/utils/env.ts`:

```typescript
export const ENV = {
  apiUrl: 'https://webapp-workwell-558424.azurewebsites.net/api/v1',
  realtimeUrl: 'wss://webapp-workwell-558424.azurewebsites.net/ws',
  useMocks: false, // IMPORTANTE: false para usar a API real
};
```

## Testar

1. Pare o Expo (Ctrl+C)
2. Limpe o cache: `npx expo start -c`
3. Teste fazer login com um usuário cadastrado na API

## Criar Usuário de Teste

Use o Swagger para criar um usuário:

**POST** `https://webapp-workwell-558424.azurewebsites.net/api/v1/Auth/register`

```json
{
  "nome": "Teste Mobile",
  "email": "teste@mobile.com",
  "senha": "Teste123!",
  "empresaId": 1
}
```

Depois faça login no app:
- Email: `teste@mobile.com`
- Senha: `Teste123!`

## Verificar Logs

No terminal do Expo, você verá:

```
🌍 Environment Configuration:
  API URL: https://webapp-workwell-558424.azurewebsites.net/api/v1
  Use Mocks: false

🔐 Login attempt for: teste@mobile.com
🌍 Using mocks: false
🔗 API URL: https://webapp-workwell-558424.azurewebsites.net/api/v1
📤 Sending login request...
✅ Login successful, token received
```

Se aparecer erro, mostre o log completo!
