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

type APICreateCheckInPayload = {
  dataCheckin?: string;
  nivelStress: number;
  horasTrabalhadas: number;
  horasSono: number;
  sentimento?: string;
  observacoes?: string;
};

type APICheckInResponse = {
  data: {
    id: number;
    usuarioId: number;
    usuarioNome: string;
    dataCheckin: string;
    nivelStress: number;
    horasTrabalhadas: number;
    horasSono: number;
    sentimento: string;
    observacoes: string;
    scoreBemEstar: number;
  };
  links: any[];
  message: string;
};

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

    try {
      const { data } = await client.get<any>(ENDPOINTS.checkIns.me);

      let checkIns = [];

      if (Array.isArray(data)) {
        checkIns = data;
      } else if (data?.data) {
        checkIns = Array.isArray(data.data) ? data.data : [data.data];
      }

      return checkIns.map((item: any) => ({
        id: item.id.toString(),
        date: item.dataCheckin,
        mood: Math.round(100 - (item.nivelStress * 10)),
        energyLevel: item.scoreBemEstar || 50,
        notes: item.observacoes || '',
        activitiesCompleted: [],
      }));
    } catch (error: any) {
      return [];
    }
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

    try {
      const nivelStress = Math.max(0, Math.min(10, Math.round((100 - payload.mood) / 10)));
      const todayDate = new Date();
      const dateOnly = todayDate.toISOString().split('T')[0];

      const apiPayload: APICreateCheckInPayload = {
        dataCheckin: dateOnly,
        nivelStress,
        horasTrabalhadas: 8,
        horasSono: 7,
        sentimento: payload.mood > 70 ? 'Felicidade' : payload.mood > 40 ? 'Neutro' : 'Tristeza',
        observacoes: payload.notes || '',
      };

      const { data } = await client.post<APICheckInResponse>(ENDPOINTS.checkIns.base, apiPayload);

      return {
        id: data.data.id.toString(),
        date: data.data.dataCheckin,
        mood: payload.mood,
        energyLevel: payload.energyLevel,
        notes: data.data.observacoes || '',
        activitiesCompleted: payload.activitiesCompleted || [],
      };
    } catch (error: any) {
      let errorMessage = error?.message;

      if (!errorMessage && error?.response?.data) {
        const apiError = error.response.data;
        if (apiError.message) {
          errorMessage = apiError.message;
        } else if (typeof apiError === 'string') {
          errorMessage = apiError;
        } else if (apiError.title) {
          errorMessage = apiError.title;
        }
      }

      if (!errorMessage) {
        errorMessage = 'Não foi possível criar o check-in. Tente novamente.';
      }

      if (errorMessage.includes('Já existe um check-in') || 
          errorMessage.includes('já realizou') ||
          errorMessage.includes('já existe') ||
          error?.response?.status === 400) {
        errorMessage = 'Você já realizou um check-in hoje. Tente novamente amanhã.';
      }

      throw new Error(errorMessage);
    }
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
    return { id, ...rest };
  },
  remove: async (id: string) => {
    if (ENV.useMocks) {
      const index = mockCheckIns.findIndex((item) => item.id === id);
      if (index !== -1) {
        mockCheckIns.splice(index, 1);
      }
      return mockDelay(true);
    }
  },
};
