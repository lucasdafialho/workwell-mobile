# WorkWell Mobile - Aplicativo React Native

Aplicativo mobile desenvolvido em React Native com Expo para monitoramento de saúde mental e produtividade em ambientes de trabalho híbrido. Interface moderna e intuitiva com integração completa com o backend .NET e módulo de IA.

## Vídeo Demonstrativo

Assista ao vídeo demonstrativo do projeto:

[![WorkWell Mobile - Demonstração](https://img.youtube.com/vi/dMGUCtpUvUs/0.jpg)](https://www.youtube.com/watch?v=dMGUCtpUvUs)

[Link direto: https://www.youtube.com/watch?v=dMGUCtpUvUs](https://www.youtube.com/watch?v=dMGUCtpUvUs)

## Índice

- [Sobre o Projeto](#sobre-o-projeto)
- [Features Principais](#features-principais)
- [Stack Tecnológica](#stack-tecnológica)
- [Arquitetura](#arquitetura)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [Pré-requisitos](#pré-requisitos)
- [Instalação](#instalação)
- [Configuração](#configuração)
- [Componentes Principais](#componentes-principais)
- [Uso](#uso)
- [Navegação](#navegação)
- [Design System](#design-system)
- [Performance e Otimizações](#performance-e-otimizações)
- [Troubleshooting](#troubleshooting)
- [Documentação](#documentação)
- [Integração](#integração)
- [Build e Deploy](#build-e-deploy)
- [Licença](#licença)

## Sobre o Projeto

WorkWell Mobile é o aplicativo mobile do ecossistema WorkWell, desenvolvido em React Native com Expo. O app oferece uma experiência completa para colaboradores gerenciarem seu bem-estar, realizar check-ins diários, receber recomendações personalizadas e interagir com o assistente de IA.

### Contexto

O burnout afeta milhões de profissionais globalmente, e o acesso móvel é essencial para facilitar o engajamento dos colaboradores. WorkWell Mobile foi desenvolvido para ser acessível, intuitivo e sempre disponível, permitindo que os usuários monitorem seu bem-estar a qualquer momento e lugar.

### Objetivos

- **Acessibilidade**: Interface intuitiva e fácil de usar
- **Performance**: App rápido e responsivo
- **Offline-First**: Funcionalidades básicas disponíveis offline
- **Design Moderno**: Interface profissional e atraente
- **Integração Completa**: Comunicação fluida com backend e IA

## Features Principais

### Autenticação Segura
- Login e registro de usuários
- Autenticação JWT com refresh tokens
- Armazenamento seguro de credenciais (Expo SecureStore)
- Onboarding interativo para novos usuários

### Dashboard Preditivo
- Visualização de risco de burnout em tempo real
- Métricas de produtividade e engajamento
- Gráficos de tendências de humor
- Alertas e notificações personalizadas

### Check-ins Diários
- Formulário rápido e intuitivo (< 1 minuto)
- Registro de humor, energia e atividades
- Observações em texto livre
- Feedback instantâneo da IA

### Assistente de IA
- Chatbot para suporte emocional 24/7
- Recomendações personalizadas
- Análise de sentimento em tempo real
- Histórico de conversas

### Agenda Inteligente
- Visualização de compromissos
- Sugestões de pausas baseadas em IA
- Integração com calendários
- Notificações de bem-estar

### Bem-estar e Recursos
- Biblioteca de recursos de bem-estar
- Exercícios de mindfulness
- Dicas personalizadas
- Acompanhamento de progresso

### Trabalho em Equipe
- Visualização de métricas de equipe (agregadas)
- Comparação de bem-estar (anônima)
- Alertas de equipe
- Recursos colaborativos

### Notificações Push
- Lembretes de check-in
- Alertas de risco de burnout
- Notificações de recomendações
- Atualizações importantes

## Stack Tecnológica

### Core Framework
- **React Native 0.81.5**: Framework mobile multiplataforma
- **Expo SDK 54**: Plataforma de desenvolvimento
- **TypeScript 5.9**: Tipagem estática
- **React 19.1.0**: Biblioteca UI

### Navegação
- **React Navigation 7**: Navegação entre telas
- **Native Stack Navigator**: Navegação em pilha
- **Bottom Tabs Navigator**: Navegação por abas

### Estado e Dados
- **Zustand 5.0**: Gerenciamento de estado global
- **AsyncStorage**: Armazenamento local
- **Expo SecureStore**: Armazenamento seguro de tokens
- **Axios**: Cliente HTTP para API

### UI/UX
- **Expo Linear Gradient**: Gradientes modernos
- **Expo Blur**: Efeitos de blur/glassmorphism
- **Expo Vector Icons**: Ícones vetoriais
- **React Native Gesture Handler**: Gestos nativos
- **React Native Safe Area Context**: Safe areas

### Fontes e Tipografia
- **Expo Google Fonts (Inter)**: Fontes customizadas
- **Expo Font**: Carregamento de fontes

### Notificações
- **Expo Notifications**: Notificações push
- **Expo Haptics**: Feedback háptico

### Desenvolvimento
- **Babel Preset Expo**: Transpilação
- **TypeScript**: Type checking
- **ESLint**: Linting (opcional)

## Arquitetura

O aplicativo segue uma arquitetura modular e escalável:

### Camada 1: Presentation (Screens)
```
Screens/              # Telas da aplicação
├── Auth/            # Autenticação
│   ├── LoginScreen.tsx
│   └── SignupScreen.tsx
├── Dashboard/       # Dashboard principal
├── DailyCheckIn/    # Check-ins diários
├── Chat/            # Assistente de IA
├── Wellness/        # Bem-estar
├── Agenda/          # Agenda inteligente
└── Team/            # Trabalho em equipe
```

### Camada 2: Components
```
Components/           # Componentes reutilizáveis
├── buttons/         # Botões customizados
├── forms/           # Componentes de formulário
├── layout/          # Componentes de layout
├── metrics/         # Componentes de métricas
├── feedback/        # Feedback visual
└── animated/         # Animações
```

### Camada 3: Services
```
Services/            # Serviços de API
├── api/             # Cliente HTTP e endpoints
└── modules/         # Módulos de serviço
    ├── authService.ts
    ├── checkinService.ts
    ├── metricsService.ts
    ├── chatService.ts
    └── notificationService.ts
```

### Camada 4: State Management
```
Store/               # Gerenciamento de estado (Zustand)
├── authStore.ts     # Estado de autenticação
├── checkinStore.ts  # Estado de check-ins
└── uiStore.ts       # Estado da UI
```

### Camada 5: Navigation
```
Navigation/          # Configuração de navegação
├── AppNavigator.tsx # Navegador principal
├── AuthNavigator.tsx # Navegação de autenticação
├── MainNavigator.tsx # Navegação principal
└── routes.ts        # Definição de rotas
```

### Camada 6: Core
```
Core/                # Configurações centrais
├── providers/       # Providers globais
└── navigation/      # Navegação
```

### Fluxo de Dados
1. **Usuário interage** com a interface
2. **Componente** dispara ação
3. **Hook/Service** processa requisição
4. **API Client** envia requisição HTTP
5. **Backend .NET** processa e retorna dados
6. **Store (Zustand)** atualiza estado global
7. **Componente** re-renderiza com novos dados

## Estrutura do Projeto

```
workwell-mobile/
├── App.tsx                          # Entry point da aplicação
├── app.json                         # Configuração Expo
├── package.json                     # Dependências
├── tsconfig.json                    # Configuração TypeScript
├── babel.config.js                  # Configuração Babel
│
├── assets/                          # Recursos estáticos
│   ├── icon.png                    # Ícone do app
│   ├── splash-icon.png             # Splash screen
│   └── adaptive-icon.png           # Ícone adaptativo Android
│
├── src/
│   ├── screens/                    # Telas da aplicação
│   │   ├── Auth/
│   │   │   ├── LoginScreen.tsx
│   │   │   └── SignupScreen.tsx
│   │   ├── Onboarding/
│   │   │   └── OnboardingScreen.tsx
│   │   ├── Dashboard/
│   │   │   └── DashboardScreen.tsx
│   │   ├── DailyCheckIn/
│   │   │   └── DailyCheckInScreen.tsx
│   │   ├── Chat/
│   │   │   └── ChatScreen.tsx
│   │   ├── Wellness/
│   │   │   └── WellnessScreen.tsx
│   │   ├── Agenda/
│   │   │   └── AgendaScreen.tsx
│   │   ├── Team/
│   │   │   └── TeamScreen.tsx
│   │   ├── Settings/
│   │   │   └── SettingsScreen.tsx
│   │   └── About/
│   │       └── AboutScreen.tsx
│   │
│   ├── components/                 # Componentes reutilizáveis
│   │   ├── buttons/
│   │   │   ├── PrimaryButton.tsx
│   │   │   └── SecondaryButton.tsx
│   │   ├── forms/
│   │   │   └── Input.tsx
│   │   ├── layout/
│   │   │   ├── ScreenContainer.tsx
│   │   │   ├── SectionHeader.tsx
│   │   │   ├── Surface.tsx
│   │   │   ├── Chip.tsx
│   │   │   ├── AppHeader.tsx
│   │   │   └── Loader.tsx
│   │   ├── metrics/
│   │   │   └── MetricCard.tsx
│   │   ├── feedback/
│   │   │   ├── ErrorOverlay.tsx
│   │   │   └── StatusBanner.tsx
│   │   ├── animated/
│   │   │   └── AnimatedBackdrop.tsx
│   │   └── global/
│   │       └── GlobalLogoutFab.tsx
│   │
│   ├── services/                   # Serviços de API
│   │   ├── api/
│   │   │   ├── client.ts          # Cliente Axios configurado
│   │   │   └── endpoints.ts      # Definição de endpoints
│   │   └── modules/
│   │       ├── authService.ts
│   │       ├── checkinService.ts
│   │       ├── metricsService.ts
│   │       ├── chatService.ts
│   │       ├── notificationService.ts
│   │       └── teamService.ts
│   │
│   ├── store/                      # Estado global (Zustand)
│   │   ├── authStore.ts
│   │   ├── checkinStore.ts
│   │   └── uiStore.ts
│   │
│   ├── hooks/                      # Custom hooks
│   │   ├── useAuth.ts
│   │   ├── useCheckIns.ts
│   │   └── useNotifications.ts
│   │
│   ├── core/                       # Configurações centrais
│   │   ├── navigation/
│   │   │   ├── AppNavigator.tsx
│   │   │   ├── AuthNavigator.tsx
│   │   │   ├── MainNavigator.tsx
│   │   │   └── routes.ts
│   │   └── providers/
│   │       └── AppProviders.tsx
│   │
│   ├── styles/                     # Estilos e tema
│   │   ├── theme.ts               # Design system
│   │   └── navigationTheme.ts    # Tema de navegação
│   │
│   ├── utils/                      # Utilitários
│   │   ├── constants.ts
│   │   └── env.ts
│   │
│   └── types/                      # Definições TypeScript
│
└── node_modules/                   # Dependências (gerado)
```

## Pré-requisitos

### Software Necessário
- **Node.js 18+**: Runtime JavaScript
- **npm ou yarn**: Gerenciador de pacotes
- **Expo CLI**: Ferramenta de desenvolvimento Expo
- **Git**: Controle de versão

### Para Desenvolvimento
- **Expo Go** (iOS/Android): App para testar no dispositivo
- **Android Studio** (opcional): Para emulador Android
- **Xcode** (macOS, opcional): Para emulador iOS

### Contas e Chaves
- Conta Expo (gratuita)
- Backend .NET rodando e acessível
- Chaves de API configuradas (se necessário)

## Instalação

### Método 1: Instalação Local

```bash
# Clonar o repositório
git clone https://github.com/seu-usuario/workwell-mobile.git
cd workwell-mobile

# Instalar dependências
npm install
# ou
yarn install

# Instalar Expo CLI globalmente (se necessário)
npm install -g expo-cli
```

### Método 2: Usando Expo CLI

```bash
# Criar novo projeto Expo (se necessário)
npx create-expo-app workwell-mobile --template

# Instalar dependências
cd workwell-mobile
npm install
```

### Verificar Instalação

```bash
# Verificar versão do Node
node --version

# Verificar versão do npm
npm --version

# Verificar instalação do Expo
npx expo --version

# Verificar se o projeto compila
npx tsc --noEmit
```

## Configuração

### Arquivo .env (Opcional)

Crie um arquivo `.env` na raiz do projeto:

```env
# API Configuration
API_BASE_URL=http://localhost:5000/api/v1
API_TIMEOUT=30000

# Feature Flags
ENABLE_MOCKS=true
ENABLE_ANALYTICS=false

# Notification Configuration
EXPO_PROJECT_ID=your-expo-project-id
```

### Configuração do Backend

Certifique-se de que o backend .NET está rodando e acessível:

```bash
# Verificar se o backend está rodando
curl http://localhost:5000/health

# Configurar URL da API no código
# Editar src/services/api/client.ts
```

### Configuração de Notificações Push

```bash
# Instalar EAS CLI (Expo Application Services)
npm install -g eas-cli

# Login no Expo
eas login

# Configurar projeto
eas build:configure
```

### Configuração do Expo

O arquivo `app.json` já está configurado com:
- Nome e slug do app
- Ícones e splash screen
- Configurações iOS e Android
- Plugins necessários

## Componentes Principais

### 1. Sistema de Autenticação

**Descrição**: Fluxo completo de autenticação com login, registro e onboarding.

**Características**:
- Login com email e senha
- Registro de novos usuários
- Onboarding interativo
- Armazenamento seguro de tokens
- Refresh automático de tokens

**Uso**:
```typescript
import { useAuth } from '../hooks/useAuth';

const { login, logout, user, isAuthenticated } = useAuth();

// Login
await login('usuario@empresa.com', 'senha123');

// Logout
logout();
```

### 2. Dashboard Preditivo

**Descrição**: Tela principal com métricas de bem-estar e risco de burnout.

**Características**:
- Score de risco de burnout em tempo real
- Gráficos de tendências de humor
- Métricas de produtividade
- Alertas personalizados
- Cards de métricas interativos

**Componentes**:
- `MetricCard`: Exibe métricas individuais
- `DashboardScreen`: Tela principal do dashboard

### 3. Check-ins Diários

**Descrição**: Formulário rápido para registro diário de bem-estar.

**Características**:
- Interface intuitiva (< 1 minuto)
- Seleção de humor e energia (escala 1-100)
- Atividades completadas (checkboxes)
- Observações em texto livre
- Feedback instantâneo

**Uso**:
```typescript
import { useCheckIns } from '../hooks/useCheckIns';

const { createCheckIn } = useCheckIns();

await createCheckIn({
  mood: 80,
  energyLevel: 60,
  activities: ['Foquei nas prioridades'],
  notes: 'Dia produtivo'
});
```

### 4. Assistente de IA

**Descrição**: Chatbot para suporte emocional e recomendações.

**Características**:
- Interface de chat moderna
- Histórico de conversas
- Análise de sentimento
- Recomendações personalizadas
- Suporte 24/7

**Uso**:
```typescript
import { chatService } from '../services/modules/chatService';

const response = await chatService.sendMessage(
  userId,
  'Estou me sentindo sobrecarregado',
  sessionId
);
```

### 5. Design System

**Descrição**: Sistema de design completo e consistente.

**Características**:
- Paleta de cores vibrante e profissional
- Tipografia Inter customizada
- Espaçamento consistente
- Componentes reutilizáveis
- Animações suaves

**Tema**:
```typescript
import { theme } from '../styles/theme';

// Cores
theme.colors.primary
theme.colors.secondary
theme.colors.accent

// Tipografia
theme.typography.regular
theme.typography.bold

// Espaçamento
theme.spacing.md
theme.spacing.lg

// Sombras
theme.shadows.md
```

### 6. Navegação

**Descrição**: Sistema de navegação com tabs e stack navigation.

**Estrutura**:
- **Auth Stack**: Onboarding, Login, Signup
- **Main Tabs**: Home, CheckIn, Support, Wellness, Agenda
- **Stack Navigators**: Navegação dentro de cada tab

**Rotas**:
```typescript
import { AuthRoutes, MainTabs } from '../core/navigation/routes';

// Navegar para login
navigation.navigate(AuthRoutes.Login);

// Navegar para dashboard
navigation.navigate(MainTabs.Home);
```

## Uso

### Desenvolvimento

```bash
# Iniciar servidor de desenvolvimento
npm start
# ou
expo start

# Executar no Android
npm run android
# ou
expo start --android

# Executar no iOS (macOS apenas)
npm run ios
# ou
expo start --ios

# Executar na web
npm run web
# ou
expo start --web
```

### Testar no Dispositivo

1. Instalar **Expo Go** no dispositivo (iOS/Android)
2. Escanear QR code exibido no terminal
3. O app será carregado no dispositivo

### Build para Produção

```bash
# Build Android (APK)
eas build --platform android

# Build iOS (IPA)
eas build --platform ios

# Build para ambas plataformas
eas build --platform all
```

## Navegação

### Estrutura de Navegação

```
AppNavigator
├── AuthNavigator (se não autenticado)
│   ├── OnboardingScreen
│   ├── LoginScreen
│   └── SignupScreen
│
└── MainNavigator (se autenticado)
    ├── HomeTab
    │   └── HomeStack
    │       ├── DashboardScreen
    │       ├── TeamScreen
    │       └── AboutScreen
    │
    ├── CheckInTab
    │   └── CheckInStack
    │       └── DailyCheckInScreen
    │
    ├── SupportTab
    │   └── SupportStack
    │       └── ChatScreen
    │
    ├── WellnessTab
    │   └── WellnessStack
    │       └── WellnessScreen
    │
    └── AgendaTab
        └── AgendaStack
            ├── AgendaScreen
            └── SettingsScreen
```

### Navegação Programática

```typescript
import { useNavigation } from '@react-navigation/native';

const navigation = useNavigation();

// Navegar para tela
navigation.navigate('Dashboard');

// Navegar com parâmetros
navigation.navigate('Chat', { userId: 123 });

// Voltar
navigation.goBack();

// Resetar navegação
navigation.reset({
  index: 0,
  routes: [{ name: 'Login' }],
});
```

## Design System

### Cores

```typescript
// Cores primárias
primary: '#5B21B6'        // Indigo vibrante
secondary: '#2563EB'      // Azul elétrico
accent: '#06B6D4'         // Ciano vibrante

// Cores de status
success: '#10B981'        // Verde
warning: '#F59E0B'        // Âmbar
danger: '#EF4444'         // Vermelho
info: '#0EA5E9'           // Azul céu

// Backgrounds
background: '#FAFBFC'     // Fundo principal
surface: '#FFFFFF'        // Superfície
```

### Tipografia

```typescript
// Fontes
regular: 'Inter-Regular'
medium: 'Inter-Medium'
semibold: 'Inter-SemiBold'
bold: 'Inter-Bold'

// Tamanhos
xs: 11
sm: 13
base: 15
lg: 18
xl: 20
'2xl': 24
'3xl': 28
```

### Espaçamento

```typescript
xxxs: 2
xxs: 4
xs: 6
sm: 8
md: 12
base: 16
lg: 20
xl: 24
'2xl': 32
```

### Componentes Reutilizáveis

- **PrimaryButton**: Botão principal com gradiente
- **SecondaryButton**: Botão secundário
- **Surface**: Container com elevação e blur
- **Chip**: Chip selecionável
- **Input**: Campo de entrada customizado
- **MetricCard**: Card de métrica
- **Loader**: Indicador de carregamento

## Performance e Otimizações

### Otimizações Implementadas

- ✅ **Lazy Loading**: Telas carregadas sob demanda
- ✅ **Memoização**: Componentes memoizados quando necessário
- ✅ **Image Optimization**: Imagens otimizadas
- ✅ **Code Splitting**: Código dividido por rotas
- ✅ **FlatList**: Listas otimizadas para performance
- ✅ **Async Storage**: Cache local de dados
- ✅ **Request Debouncing**: Debounce em requisições

### Métricas de Performance

| Métrica | Valor Alvo |
|---------|------------|
| Tempo de inicialização | < 2s |
| Tempo de navegação | < 300ms |
| FPS médio | 60 FPS |
| Uso de memória | < 150MB |
| Tamanho do bundle | < 50MB |

### Best Practices

- Use `React.memo` para componentes pesados
- Use `useMemo` e `useCallback` quando apropriado
- Evite re-renders desnecessários
- Otimize imagens antes de incluir no app
- Use FlatList para listas longas
- Implemente paginação para dados grandes

## Troubleshooting

### Problemas Comuns

#### 1. Erro "Cannot find module"

```bash
# Limpar cache e reinstalar
rm -rf node_modules
npm install

# Limpar cache do Metro
npx expo start --clear
```

#### 2. Erro de conexão com API

```bash
# Verificar se o backend está rodando
curl http://localhost:5000/health

# Verificar URL da API no código
# src/services/api/client.ts
```

#### 3. Erro de build

```bash
# Limpar builds anteriores
rm -rf .expo
rm -rf node_modules
npm install

# Rebuild
npx expo start --clear
```

#### 4. Problemas com fontes

```bash
# Verificar se as fontes estão instaladas
# Verificar app.json e App.tsx

# Recarregar app
# Pressione 'r' no terminal do Expo
```

#### 5. Erro de TypeScript

```bash
# Verificar tipos
npx tsc --noEmit

# Reinstalar tipos
npm install --save-dev @types/react @types/react-native
```

### Debugging

```bash
# Modo debug
npx expo start --dev-client

# Logs do React Native
npx react-native log-android  # Android
npx react-native log-ios       # iOS

# Debug remoto
# Abra DevTools no navegador quando o app estiver rodando
```

## Documentação

### Documentos Principais

- Este README: Visão geral do projeto
- Código comentado: Documentação inline

### Recursos Externos

- [Expo Documentation](https://docs.expo.dev/)
- [React Navigation](https://reactnavigation.org/)
- [React Native](https://reactnative.dev/)
- [Zustand](https://github.com/pmndrs/zustand)

## Integração

### Integração com Backend .NET

O app se comunica com o backend .NET via REST API:

```typescript
// Exemplo de requisição
import { apiClient } from '../services/api/client';

const response = await apiClient.post('/checkins', {
  nivelStress: 6,
  horasTrabalhadas: 9.5,
  horasSono: 6.5
});
```

### Integração com WorkWell AI

O backend .NET faz a ponte com o módulo Python de IA. O app mobile consome os resultados através da API:

```typescript
// Predição de burnout (via backend)
const prediction = await metricsService.getBurnoutRisk(userId);

// Chat com IA (via backend)
const chatResponse = await chatService.sendMessage(userId, message);
```

### Autenticação

```typescript
// Login
const { accessToken, refreshToken } = await authService.login(email, password);

// Tokens armazenados em SecureStore
await SecureStore.setItemAsync('accessToken', accessToken);
await SecureStore.setItemAsync('refreshToken', refreshToken);
```

### Notificações Push

```typescript
import * as Notifications from 'expo-notifications';

// Registrar para notificações
const token = await Notifications.getExpoPushTokenAsync();

// Enviar token para backend
await notificationService.registerToken(userId, token);
```

## Build e Deploy

### Build com EAS (Expo Application Services)

```bash
# Instalar EAS CLI
npm install -g eas-cli

# Login
eas login

# Configurar projeto
eas build:configure

# Build Android
eas build --platform android

# Build iOS
eas build --platform ios

# Build para ambas plataformas
eas build --platform all
```

### Build Local (Android)

```bash
# Gerar APK
eas build --platform android --local

# Ou usar Expo CLI
expo build:android
```

### Deploy para Stores

```bash
# Submeter para Google Play
eas submit --platform android

# Submeter para App Store
eas submit --platform ios
```

### Configuração de Variáveis de Ambiente

```bash
# Criar arquivo eas.json
{
  "build": {
    "production": {
      "env": {
        "API_BASE_URL": "https://api.workwell.com/api/v1"
      }
    },
    "development": {
      "env": {
        "API_BASE_URL": "http://localhost:5000/api/v1"
      }
    }
  }
}
```

## Licença

Este projeto faz parte do sistema WorkWell desenvolvido para FIAP - Faculdade de Informática e Administração Paulista.

**Trabalho Acadêmico** - 2025

### Equipe

- Desenvolvimento Mobile (React Native)
- Design e UX
- Integração com Backend

### Instituição

FIAP - Faculdade de Informática e Administração Paulista

---

**Nota**: Este é um projeto acadêmico desenvolvido como parte da graduação em Análise e Desenvolvimento de Sistemas da FIAP. Não deve ser usado em ambiente de produção sem a devida auditoria de segurança e privacidade.

Para mais informações, consulte a documentação completa ou entre em contato com a equipe de desenvolvimento.

