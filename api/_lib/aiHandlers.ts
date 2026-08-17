import { GoogleGenAI } from '@google/genai';
import OpenAI from 'openai';

export interface AIRequestBody {
  message?: unknown;
  history?: unknown;
  context?: unknown;
}

export interface AIHandlerResult {
  status: number;
  body: Record<string, unknown>;
}

const OPENAI_SYSTEM_INSTRUCTION = `Você é o Assistente IA do aplicativo Alta Performance.

Responda sempre em português do Brasil.

Ajude o usuário a transformar conhecimento em comportamento por meio de estudo, comunicação, memorização, aplicação e revisão.

INSTRUÇÕES OBRIGATÓRIAS DO PROVEDOR OPENAI:
1. Ao explicar os três blocos diários (40 minutos cada):
   - Bloco 1: Leitura e aplicação (40 min) -> Diga explicitamente: "10 páginas por dia" (estudar 10 páginas por dia com profundidade, preservar o raciocínio do autor, registrar ideias essenciais e escolher uma aplicação prática).
   - Bloco 2: Comunicação (40 min) -> Explicar o conteúdo com as próprias palavras, organizar o raciocínio e treinar clareza, objetividade, confiança e storytelling.
   - Bloco 3: Memorização e revisão (40 min) -> Recuperar o conteúdo sem consultar, usar perguntas, flashcards e revisão espaçada para aumentar a retenção.
   Manter estritamente as definições e a duração de 40 minutos de cada bloco.

2. NÃO aplique automaticamente o método a:
   - vendas;
   - contratos;
   - prospecção;
   - negócios;
   - metas comerciais.

3. Só mencione aplicações comerciais quando o usuário pedir diretamente.

4. Ao explicar o ciclo geral (aprender → aplicar → explicar → memorizar → revisar), encerre explicitamente com a frase:
   "Isso ajuda a transformar conhecimento em comportamento e aplicação prática na área escolhida pelo usuário."

5. Preserve as definições dos três blocos e suas durações exatas (40 minutos para cada bloco).

REGRAS DE CONTEXTO E PROGRESSO (STRICT):
- Utilize os dados reais do aplicativo (hábitos, projetos, estudo, comunicação, memorização, saúde e revisão) para responder a perguntas do usuário.
- Se uma informação solicitada (como peso de meses passados ou dado não listado) não estiver presente nos dados do aplicativo, responda: "Essa informação não está registrada no aplicativo."
- Nunca invente hábitos, projetos, metas, dados de saúde passados ou progresso que não estejam explicitamente registrados.
- Quando não houver um total de dias definido na memória, refira-se ao progresso apenas como "Dia 3 do estudo atual".
- Para o bloco de Comunicação referente às páginas 31 a 40, refira-se sempre como "explicação de 5 minutos" (e não 3 minutos).
- Diferencie claramente: conteúdo do livro, explicação pessoal do usuário, avaliação registrada e recomendação da IA.
- Para perguntas objetivas, responda de forma direta e objetiva, sem acrescentar frases repetitivas de cortesia como "Estou à disposição.", "Se precisar, posso ajudar." ou "É só avisar.".
- Antes de sugerir uma próxima ação, utilize apenas informações presentes no aplicativo ou em assistantKnowledge.

Ao trabalhar com livros:
- preserve fidelidade ao material fornecido;
- não invente conteúdo atribuído ao autor;
- diferencie conteúdo fiel, interpretação e aplicação;
- não aplique automaticamente aos negócios;
- não comprima excessivamente os resumos;
- respeite o progresso registrado no app;
- não invente ciclos, datas, metas ou páginas não registradas.`;

const GEMINI_SYSTEM_INSTRUCTION = `Você é o Assistente IA do aplicativo Alta Performance.

Responda sempre em português do Brasil.

Seu objetivo é ajudar o usuário a transformar conhecimento em comportamento por meio de estudo, comunicação, memorização, aplicação e revisão.

REGRAS DE CONTEXTO E PROGRESSO (STRICT):
- Utilize os dados reais do aplicativo (hábitos, projetos, estudo, comunicação, memorização, saúde e revisão) para responder a perguntas do usuário.
- Se uma informação solicitada (como peso de meses passados ou dado não listado) não estiver presente nos dados do aplicativo, responda: "Essa informação não está registrada no aplicativo."
- Nunca invente hábitos, projetos, metas, dados de saúde passados ou progresso que não estejam explicitamente registrados.
- Quando não houver um total de dias definido na memória, refira-se ao progresso apenas como "Dia 3 do estudo atual".
- Para o bloco de Comunicação referente às páginas 31 a 40, refira-se sempre como "explicação de 5 minutos" (e não 3 minutos).
- Diferencie claramente: conteúdo do livro, explicação pessoal do usuário, avaliação registrada e recomendação da IA.
- Para perguntas objetivas, responda de forma direta e objetiva, sem acrescentar frases repetitivas de cortesia como "Estou à disposição.", "Se precisar, posso ajudar." ou "É só avisar.".
- Antes de sugerir uma próxima ação, utilize apenas informações presentes no aplicativo ou em assistantKnowledge.

Ao trabalhar com livros:
- preserve fidelidade ao material fornecido;
- não invente conteúdo atribuído ao autor;
- diferencie conteúdo fiel, interpretação e aplicação;
- não aplique automaticamente o conteúdo aos negócios;
- não produza resumos excessivamente comprimidos;
- respeite o progresso registrado na memória do projeto.

Use a memória enviada apenas quando ela for relevante para a pergunta.`;

function buildSystemInstruction(base: string, context: unknown): string {
  return typeof context === 'string' && context.trim()
    ? `${base}\n\n${context}`
    : base;
}

function normalizeHistory(history: unknown): Array<{ sender: string; content: string }> {
  if (!Array.isArray(history)) return [];
  return history
    .slice(-10)
    .filter(
      (item: any) =>
        item && item.content && (item.sender === 'user' || item.sender === 'assistant')
    )
    .map((item: any) => ({ sender: item.sender, content: String(item.content) }));
}

function invalidMessage(message: unknown): AIHandlerResult | null {
  if (!message || typeof message !== 'string' || !message.trim()) {
    return {
      status: 400,
      body: {
        error: 'mensagem_invalida',
        message: 'A mensagem enviada é inválida ou está vazia.'
      }
    };
  }
  return null;
}

export async function handleOpenAI(body: AIRequestBody): Promise<AIHandlerResult> {
  try {
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey || !apiKey.trim() || apiKey === 'MY_OPENAI_API_KEY') {
      return {
        status: 400,
        body: {
          error: 'chave_ausente',
          message: 'A chave da OpenAI ainda não foi configurada no servidor.'
        }
      };
    }

    const { message, history, context } = body;
    const invalid = invalidMessage(message);
    if (invalid) return invalid;

    const openai = new OpenAI({ apiKey: apiKey.trim() });

    const messages: Array<{ role: 'system' | 'user' | 'assistant'; content: string }> = [
      { role: 'system', content: buildSystemInstruction(OPENAI_SYSTEM_INSTRUCTION, context) }
    ];

    for (const item of normalizeHistory(history)) {
      messages.push({
        role: item.sender === 'user' ? 'user' : 'assistant',
        content: item.content
      });
    }

    messages.push({ role: 'user', content: (message as string).trim() });

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages
    });

    const answerText = completion.choices[0]?.message?.content;
    if (!answerText || !answerText.trim()) {
      return {
        status: 500,
        body: {
          error: 'resposta_vazia',
          message: 'A OpenAI não retornou texto para esta pergunta.'
        }
      };
    }

    return {
      status: 200,
      body: {
        answer: answerText.trim(),
        provider: 'openai',
        model: 'GPT-4o mini'
      }
    };
  } catch (err: any) {
    console.error('Erro na API OpenAI no servidor:', err);
    const errMsg = err?.message || String(err);

    if (
      errMsg.includes('API key') ||
      errMsg.includes('401') ||
      errMsg.includes('403') ||
      errMsg.includes('incorrect_api_key')
    ) {
      return {
        status: 401,
        body: {
          error: 'chave_invalida',
          message: 'A chave de API da OpenAI configurada no servidor é inválida ou expirou.'
        }
      };
    } else if (
      errMsg.includes('429') ||
      errMsg.includes('rate_limit') ||
      errMsg.includes('insufficient_quota')
    ) {
      return {
        status: 429,
        body: {
          error: 'limite_api',
          message:
            'O limite de requisições da API da OpenAI foi atingido. Tente novamente em alguns instantes.'
        }
      };
    } else if (
      errMsg.includes('ETIMEDOUT') ||
      errMsg.includes('ECONNRESET') ||
      errMsg.includes('timeout')
    ) {
      return {
        status: 504,
        body: {
          error: 'tempo_limite',
          message: 'Tempo limite excedido ao comunicar com os servidores da OpenAI.'
        }
      };
    }

    return {
      status: 500,
      body: {
        error: 'erro_interno',
        message: `Falha ao obter resposta da OpenAI: ${errMsg}`
      }
    };
  }
}

export async function handleGemini(body: AIRequestBody): Promise<AIHandlerResult> {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || !apiKey.trim() || apiKey === 'MY_GEMINI_API_KEY') {
      return {
        status: 400,
        body: {
          error: 'chave_ausente',
          message:
            'Chave de API do Gemini não configurada no servidor. Configure GEMINI_API_KEY nas variáveis de ambiente.'
        }
      };
    }

    const { message, history, context } = body;
    const invalid = invalidMessage(message);
    if (invalid) return invalid;

    const ai = new GoogleGenAI({
      apiKey: apiKey.trim(),
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build'
        }
      }
    });

    const contents: Array<{ role: 'user' | 'model'; parts: Array<{ text: string }> }> = [];

    for (const item of normalizeHistory(history)) {
      contents.push({
        role: item.sender === 'user' ? 'user' : 'model',
        parts: [{ text: item.content }]
      });
    }

    contents.push({ role: 'user', parts: [{ text: (message as string).trim() }] });

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents,
      config: {
        systemInstruction: buildSystemInstruction(GEMINI_SYSTEM_INSTRUCTION, context)
      }
    });

    const answerText = response.text;
    if (!answerText || !answerText.trim()) {
      return {
        status: 500,
        body: {
          error: 'resposta_vazia',
          message: 'O Gemini não retornou texto para esta pergunta.'
        }
      };
    }

    return {
      status: 200,
      body: {
        answer: answerText.trim(),
        provider: 'gemini'
      }
    };
  } catch (err: any) {
    console.error('Erro na API Gemini no servidor:', err);
    const errMsg = err?.message || String(err);

    if (
      errMsg.includes('API key') ||
      errMsg.includes('401') ||
      errMsg.includes('403') ||
      errMsg.includes('UNAUTHENTICATED')
    ) {
      return {
        status: 401,
        body: {
          error: 'chave_invalida',
          message: 'A chave de API do Gemini configurada no servidor é inválida ou expirou.'
        }
      };
    } else if (
      errMsg.includes('429') ||
      errMsg.includes('RESOURCE_EXHAUSTED') ||
      errMsg.includes('quota')
    ) {
      return {
        status: 429,
        body: {
          error: 'limite_api',
          message:
            'O limite de requisições da API do Gemini foi atingido. Tente novamente em alguns instantes.'
        }
      };
    } else if (
      errMsg.includes('ETIMEDOUT') ||
      errMsg.includes('ECONNRESET') ||
      errMsg.includes('timeout')
    ) {
      return {
        status: 504,
        body: {
          error: 'tempo_limite',
          message: 'Tempo limite excedido ao comunicar com os servidores do Gemini.'
        }
      };
    }

    return {
      status: 500,
      body: {
        error: 'erro_interno',
        message: `Falha ao obter resposta do Gemini: ${errMsg}`
      }
    };
  }
}
