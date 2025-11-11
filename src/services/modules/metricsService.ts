import client from '../api/client';
import { ENDPOINTS } from '../api/endpoints';
import { ENV } from '../../utils/env';

export type DashboardMetrics = {
  burnoutRiskScore: number;
  productivityIndex: number;
  engagementLevel: number;
  moodTrend: Array<{ date: string; value: number }>;
  alerts: Array<{ id: string; type: string; message: string; createdAt: string }>;
};

const mockDelay = async <T>(result: T, delay = 200): Promise<T> =>
  new Promise((resolve) => setTimeout(() => resolve(result), delay));

const mockDashboard: DashboardMetrics = {
  burnoutRiskScore: 62,
  productivityIndex: 88,
  engagementLevel: 81,
  moodTrend: Array.from({ length: 7 }).map((_, index) => ({
    date: new Date(Date.now() - (6 - index) * 86400000).toISOString(),
    value: 60 + index * 4 - (index === 3 ? 6 : 0),
  })),
  alerts: [
    {
      id: 'alert-1',
      type: 'risk_moderate',
      message: 'O time de operações apresentou leve queda de humor nos últimos 3 dias.',
      createdAt: new Date().toISOString(),
    },
    {
      id: 'alert-2',
      type: 'info',
      message: 'Sessões de meditação tiveram alta adesão nesta manhã.',
      createdAt: new Date(Date.now() - 3600000).toISOString(),
    },
  ],
};

export const metricsService = {
  dashboard: async () => {
    if (ENV.useMocks) {
      return mockDelay(mockDashboard);
    }
    const { data } = await client.get<DashboardMetrics>(ENDPOINTS.metrics.dashboard);
    return data;
  },
  burnoutRisk: async () => {
    if (ENV.useMocks) {
      return mockDelay({ level: 'moderado', score: mockDashboard.burnoutRiskScore });
    }
    const { data } = await client.get<{ level: string; score: number }>(ENDPOINTS.metrics.burnoutRisk);
    return data;
  },
};
