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
    return mockDelay(mockMessages);
  },

  send: async (message: string) => {
    const generateMockResponse = (userMessage: string): string => {
      const msg = userMessage.toLowerCase();
      if (msg.includes('cansado') || msg.includes('cansaço') || msg.includes('exausto')) {
        return 'Percebi que você está se sentindo cansado. Recomendo fazer uma pausa de 10 minutos com a técnica de respiração 4-7-8: inspire por 4 segundos, segure por 7, expire por 8. Isso ajuda a reduzir o estresse e recuperar energia.';
      }

      if (msg.includes('estressado') || msg.includes('estresse') || msg.includes('ansioso')) {
        return 'O estresse pode afetar seu bem-estar. Que tal experimentar um alongamento ativo? Levante-se, estique os braços acima da cabeça, faça rotações de pescoço e respire profundamente. Apenas 5 minutos podem fazer diferença!';
      }

      if (msg.includes('produtivo') || msg.includes('foco') || msg.includes('concentr')) {
        return 'Ótimo que você está focado em produtividade! Para manter o foco, sugiro a técnica Pomodoro: 25 minutos de trabalho concentrado, seguidos de 5 minutos de pausa. E não esqueça de se hidratar!';
      }

      if (msg.includes('pausas') || msg.includes('descanso')) {
        return 'Pausas regulares são essenciais para a saúde mental! Recomendo pausas curtas a cada 90 minutos. Durante a pausa, evite telas - prefira uma caminhada rápida ou exercícios de respiração.';
      }

      if (msg.includes('burnout') || msg.includes('esgotado')) {
        return 'Sinais de burnout requerem atenção. Além de pausas regulares, considere: 1) Definir limites claros entre trabalho e vida pessoal, 2) Praticar atividades que você gosta, 3) Conversar com sua equipe sobre sua carga de trabalho. Seu bem-estar é prioridade!';
      }

      if (msg.includes('como') && (msg.includes('vai') || msg.includes('está'))) {
        return 'Olá! Estou aqui para ajudar você a melhorar seu bem-estar no trabalho. Como você está se sentindo hoje? Compartilhe sobre sua energia, humor ou qualquer desafio que esteja enfrentando.';
      }

      if (msg.includes('obrigado') || msg.includes('obrigada') || msg.includes('valeu')) {
        return 'Por nada! Estou sempre aqui para apoiar seu bem-estar. Lembre-se de fazer check-ins regulares para eu poder oferecer recomendações mais personalizadas. Cuide-se!';
      }

      return `Entendi sua mensagem: "${userMessage}". Com base nisso, sugiro que você: 1) Faça uma pausa de 5 minutos, 2) Pratique respiração consciente, 3) Mantenha-se hidratado. Continue registrando seus check-ins diários para eu poder personalizar ainda mais minhas recomendações!`;
    };

    const assistantMessage: ChatMessage = {
      id: `assistant-${Date.now()}`,
      sender: 'assistant',
      createdAt: new Date().toISOString(),
      content: generateMockResponse(message),
    };

    mockMessages.push(assistantMessage);

    return mockDelay(assistantMessage);
  },
};
