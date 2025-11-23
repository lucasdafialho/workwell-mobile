export const ENDPOINTS = {
  auth: {
    login: '/Auth/login',
    signup: '/Auth/register',
    refresh: '/Auth/refresh',
    logout: '/Auth/logout',
  },
  checkIns: {
    base: '/CheckIns',
    me: '/CheckIns/me',
    byId: (id: number) => `/CheckIns/${id}`,
    statistics: '/CheckIns/me/statistics',
  },
  burnout: {
    predict: '/Burnout/predict/me',
    predictById: (userId: number) => `/Burnout/predict/${userId}`,
    train: '/Burnout/train-model',
  },
  aiAssistant: {
    chat: '/AIAssistant/chat',
    recommendations: '/AIAssistant/recommendations',
    analyzeSentiment: '/AIAssistant/analyze-sentiment',
  },
  metrics: {
    dashboard: '/metrics/dashboard',
    burnoutRisk: '/Burnout/predict/me',
  },
  team: {
    members: '/team/members',
    availability: '/team/availability',
  },
  chat: {
    history: '/chat/history',
    send: '/AIAssistant/chat',
  },
  notifications: {
    registerDevice: '/notifications/device',
    preferences: '/notifications/preferences',
  },
};
