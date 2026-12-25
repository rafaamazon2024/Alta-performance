import { AIProvider, AIProviderType, AIServiceResponse, AIHistoryMessage } from '../types/ai';
import { getFormattedKnowledgeContext } from '../data/assistantKnowledge';
import { buildHabitContext } from './habitContextService';
import { buildStudyContext } from './studyContextService';
import { buildCommunicationContext } from './communicationContextService';

function getFullAIContext(): string {
  const knowledge = 'Você é o tutor de Padrões de Alta Performance. Considere somente os dados reais do ciclo ativo abaixo. Não confunda exemplos do ciclo antigo com resultados atuais. Não invente páginas, progresso ou evidências. Seu escopo é leitura, memória, comunicação e aplicação intelectual. Para agenda, hábitos, saúde e metas gerais, oriente a usar o General Valente.';
  const studyContext = buildStudyContext();
  return `${knowledge}\n\n${studyContext}`;
}

function chooseProviderForAuto(message: string): 'openai' | 'gemini' {
  const lower = message.toLowerCase().trim();

  // Perguntas explicitamente pedindo Gemini ou ecossistema Google
  if (
    lower.includes('gemini') ||
    lower.includes('google') ||
    lower.includes('workspace') ||
    lower.includes('drive') ||
    lower.includes('sheets') ||
    lower.includes('docs') ||
    lower.includes('gmail')
  ) {
    return 'gemini';
  }

  // Imagens / visuais
  if (
    lower.includes('imagem') ||
    lower.includes('imagens') ||
    lower.includes('foto') ||
    lower.includes('fotos') ||
    lower.includes('figura') ||
    lower.includes('ilustração') ||
    lower.includes('ilustracao') ||
    lower.includes('desenho') ||
    lower.includes('visual') ||
    lower.includes('png') ||
    lower.includes('jpg') ||
    lower.includes('jpeg')
  ) {
    return 'gemini';
  }

  // Vídeos
  if (
    lower.includes('vídeo') ||
    lower.includes('video') ||
    lower.includes('vídeos') ||
    lower.includes('videos') ||
    lower.includes('filme') ||
    lower.includes('mp4') ||
    lower.includes('youtube')
  ) {
    return 'gemini';
  }

  // Arquivos multimodais
  if (
    lower.includes('multimodal') ||
    lower.includes('anexo') ||
    lower.includes('áudio') ||
    lower.includes('audio') ||
    lower.includes('mp3') ||
    lower.includes('wav')
  ) {
    return 'gemini';
  }

  // Documentos muito longos
  if (
    lower.includes('documento muito longo') ||
    lower.includes('documentos muito longos') ||
    lower.includes('texto muito longo') ||
    lower.includes('livro inteiro') ||
    lower.includes('arquivo muito grande')
  ) {
    return 'gemini';
  }

  // Padrão: OpenAI para resumos, explicações, organização de ideias, exercícios,
  // comunicação, memorização, revisão, análise de texto, planejamento e métodos do app.
  return 'openai';
}

async function fetchOpenAI(
  message: string,
  history: AIHistoryMessage[],
  isAuto: boolean
): Promise<AIServiceResponse> {
  try {
    const context = getFullAIContext();
    const response = await fetch('/api/ai/openai', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        message,
        history: history.slice(-10),
        context
      })
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      const errorMessage = data?.message || `Erro HTTP ${response.status} ao conectar com a OpenAI.`;
      throw new Error(errorMessage);
    }

    if (!data.answer) {
      throw new Error('Nenhuma resposta foi retornada pelo serviço OpenAI.');
    }

    return {
      text: data.answer,
      providerUsed: 'openai',
      modelName: isAuto ? 'Automático → GPT' : (data.model || 'GPT-4o mini')
    };
  } catch (err: any) {
    if (err.name === 'TypeError' && err.message.includes('fetch')) {
      throw new Error('Falha de rede ao conectar com o servidor do assistente.');
    }
    throw err;
  }
}

async function fetchGemini(
  message: string,
  history: AIHistoryMessage[],
  isAuto: boolean
): Promise<AIServiceResponse> {
  try {
    const context = getFullAIContext();
    const response = await fetch('/api/ai/gemini', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        message,
        history: history.slice(-10),
        context
      })
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      const errorMessage = data?.message || `Erro HTTP ${response.status} ao conectar com o Gemini.`;
      throw new Error(errorMessage);
    }

    if (!data.answer) {
      throw new Error('Nenhuma resposta foi retornada pelo serviço Gemini.');
    }

    return {
      text: data.answer,
      providerUsed: 'gemini',
      modelName: isAuto ? 'Automático → Gemini' : 'Gemini 3.6 Flash'
    };
  } catch (err: any) {
    if (err.name === 'TypeError' && err.message.includes('fetch')) {
      throw new Error('Falha de rede ao conectar com o servidor do assistente.');
    }
    throw err;
  }
}

export class AIService implements AIProvider {
  /**
   * Envia uma mensagem para o modelo selecionado.
   * Se for 'openai', chama a API /api/ai/openai.
   * Se for 'gemini', chama a API /api/ai/gemini.
   * Se for 'auto', escolhe o modelo apropriado com base no conteúdo da mensagem.
   */
  async sendMessage(
    provider: AIProviderType,
    message: string,
    history: AIHistoryMessage[] = []
  ): Promise<AIServiceResponse> {
    const trimmedMessage = message.trim();
    if (!trimmedMessage) {
      throw new Error('A mensagem não pode estar vazia.');
    }

    if (provider === 'openai') {
      return fetchOpenAI(trimmedMessage, history, false);
    }

    if (provider === 'gemini') {
      return fetchGemini(trimmedMessage, history, false);
    }

    // Modo Automático: escolhe com base no tipo de solicitação
    const chosenProvider = chooseProviderForAuto(trimmedMessage);
    if (chosenProvider === 'gemini') {
      return fetchGemini(trimmedMessage, history, true);
    } else {
      return fetchOpenAI(trimmedMessage, history, true);
    }
  }
}

export const aiService = new AIService();


