export const ENDPOINTS = {
  auth: {
    login: '/auth/login',
    signup: '/auth/signup',
    me: '/auth/me',
  },
  checkIns: {
    base: '/checkins',
  },
  metrics: {
    dashboard: '/metrics/dashboard',
    burnoutRisk: '/metrics/burnout-risk',
  },
  team: {
    members: '/team/members',
    availability: '/team/availability',
  },
  chat: {
    history: '/chat/history',
    send: '/chat/send',
  },
  notifications: {
    registerDevice: '/notifications/device',
    preferences: '/notifications/preferences',
  },
};
