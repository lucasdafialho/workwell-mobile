import client from '../api/client';
import { ENDPOINTS } from '../api/endpoints';
import { CheckInEntry } from '../../store/checkinStore';
import { ENV } from '../../utils/env';

const mockDelay = async <T>(result: T, delay = 250): Promise<T> =>
  new Promise((resolve) => setTimeout(() => resolve(result), delay));

const mockCheckIns: CheckInEntry[] = [
  {
    id: 'checkin-1',
    date: new Date().toISOString(),
    mood: 75,
    energyLevel: 65,
    notes: 'Dia produtivo, porém cansativo. Fiz pausas curtas.',
    activitiesCompleted: ['Foquei nas prioridades', 'Realizei pausas'],
  },
  {
    id: 'checkin-2',
    date: new Date(Date.now() - 86400000).toISOString(),
    mood: 60,
    energyLevel: 55,
    notes: 'Muitas reuniões, IA sugeriu respiração guiada.',
    activitiesCompleted: ['Participei de reuniões'],
  },
];

type CreateCheckInPayload = {
  mood: number;
  energyLevel: number;
  notes?: string;
  activitiesCompleted?: string[];
};

type UpdateCheckInPayload = CreateCheckInPayload & { id: string };

export const checkinService = {
  list: async () => {
    if (ENV.useMocks) {
      return mockDelay([...mockCheckIns].sort((a, b) => (a.date < b.date ? 1 : -1)));
    }
    const { data } = await client.get<CheckInEntry[]>(ENDPOINTS.checkIns.base);
    return data;
  },
  create: async (payload: CreateCheckInPayload) => {
    if (ENV.useMocks) {
      const entry: CheckInEntry = {
        id: `checkin-${Date.now()}`,
        date: new Date().toISOString(),
        mood: payload.mood,
        energyLevel: payload.energyLevel,
        notes: payload.notes,
        activitiesCompleted: payload.activitiesCompleted,
      };
      mockCheckIns.unshift(entry);
      return mockDelay(entry);
    }
    const { data } = await client.post<CheckInEntry>(ENDPOINTS.checkIns.base, payload);
    return data;
  },
  update: async ({ id, ...rest }: UpdateCheckInPayload) => {
    if (ENV.useMocks) {
      const index = mockCheckIns.findIndex((item) => item.id === id);
      if (index !== -1) {
        mockCheckIns[index] = { ...mockCheckIns[index], ...rest };
        return mockDelay(mockCheckIns[index]);
      }
      throw new Error('Check-in não encontrado');
    }
    const { data } = await client.put<CheckInEntry>(`${ENDPOINTS.checkIns.base}/${id}`, rest);
    return data;
  },
  remove: async (id: string) => {
    if (ENV.useMocks) {
      const index = mockCheckIns.findIndex((item) => item.id === id);
      if (index !== -1) {
        mockCheckIns.splice(index, 1);
      }
      return mockDelay(true);
    }
    await client.delete(`${ENDPOINTS.checkIns.base}/${id}`);
  },
};
