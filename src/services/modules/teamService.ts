import client from '../api/client';
import { ENDPOINTS } from '../api/endpoints';
import { ENV } from '../../utils/env';

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  avatarUrl?: string;
  status?: 'online' | 'offline' | 'busy';
  wellbeingIndex?: number;
}

export interface AvailabilitySlot {
  memberId: string;
  start: string;
  end: string;
  type: 'focus' | 'meeting' | 'break';
}

const mockDelay = async <T>(result: T, delay = 220): Promise<T> =>
  new Promise((resolve) => setTimeout(() => resolve(result), delay));

const mockMembers: TeamMember[] = [
  { id: 'member-1', name: 'Ana Souza', role: 'Product Owner', status: 'online', wellbeingIndex: 84 },
  { id: 'member-2', name: 'João Lima', role: 'Desenvolvedor iOS', status: 'busy', wellbeingIndex: 71 },
  { id: 'member-3', name: 'Marina Costa', role: 'People Partner', status: 'online', wellbeingIndex: 90 },
  { id: 'member-4', name: 'Carlos Mendes', role: 'Data Scientist', status: 'offline', wellbeingIndex: 65 },
];

const mockAvailability: AvailabilitySlot[] = [
  {
    memberId: 'member-1',
    start: new Date().toISOString(),
    end: new Date(Date.now() + 30 * 60000).toISOString(),
    type: 'meeting',
  },
  {
    memberId: 'member-2',
    start: new Date(Date.now() + 60 * 60000).toISOString(),
    end: new Date(Date.now() + 120 * 60000).toISOString(),
    type: 'focus',
  },
];

export const teamService = {
  members: async () => {
    if (ENV.useMocks) {
      return mockDelay(mockMembers);
    }

    try {
      const { data } = await client.get<TeamMember[]>(ENDPOINTS.team.members);
      return data;
    } catch (error) {
      return mockMembers;
    }
  },
  availability: async () => {
    if (ENV.useMocks) {
      return mockDelay(mockAvailability);
    }

    try {
      const { data } = await client.get<AvailabilitySlot[]>(ENDPOINTS.team.availability);
      return data;
    } catch (error) {
      return mockAvailability;
    }
  },
};
