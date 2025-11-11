import client from '../api/client';
import { ENDPOINTS } from '../api/endpoints';
import { ENV } from '../../utils/env';

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  content: string;
  createdAt: string;
  moodTag?: string;
}

const mockMessages: ChatMessage[] = [
  {
    id: 'assistant-1',
    sender: 'assistant',
    content: 'Olá! Como você está se sentindo hoje? Posso sugerir uma pausa ativa ou uma respiração guiada.',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'assistant-2',
    sender: 'assistant',
    content: 'Lembre-se que registrar seu check-in diário ajuda a IA a prevenir sinais de burnout.',
    createdAt: new Date(Date.now() - 5 * 60000).toISOString(),
  },
];

const mockDelay = async <T>(result: T, delay = 400): Promise<T> =>
  new Promise((resolve) => setTimeout(() => resolve(result), delay));

export const chatService = {
  history: async () => {
    if (ENV.useMocks) {
      return mockDelay(mockMessages);
    }
    const { data } = await client.get<ChatMessage[]>(ENDPOINTS.chat.history);
    return data;
  },
  send: async (message: string) => {
    if (ENV.useMocks) {
      const assistantMessage: ChatMessage = {
        id: `assistant-${Date.now()}`,
        sender: 'assistant',
        createdAt: new Date().toISOString(),
        content:
          message.length > 0
            ? `Entendi! Com base no que você compartilhou, recomendo uma pausa de 5 minutos e a rotina de ${message.includes('cansaço') ? 'respiração 4-7-8' : 'alongamento ativo'} para recuperar energia.`
            : 'Estou aqui para ajudar. Conte um pouco mais sobre sua rotina para sugerir algo específico.',
      };
      mockMessages.push(assistantMessage);
      return mockDelay(assistantMessage);
    }
    const { data } = await client.post<ChatMessage>(ENDPOINTS.chat.send, { message });
    return data;
  },
};
