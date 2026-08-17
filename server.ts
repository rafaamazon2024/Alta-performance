import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import OpenAI from 'openai';

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '10mb' }));

  // API endpoint para comunicação com a OpenAI
  app.post('/api/ai/openai', async (req, res) => {
    try {
      const apiKey = process.env.OPENAI_API_KEY;
      if (!apiKey || !apiKey.trim() || apiKey === 'MY_OPENAI_API_KEY') {
        return res.status(400).json({
          error: 'chave_ausente',
          message: 'A chave da OpenAI ainda não foi configurada no servidor.'
        });
      }

      const { message, history, context } = req.body;
      if (!message || typeof message !== 'string' || !message.trim()) {
        return res.status(400).json({
          error: 'mensagem_invalida',
          message: 'A mensagem enviada é inválida ou está vazia.'
        });
      }

      const openai = new OpenAI({
        apiKey: apiKey.trim()
      });

      const baseSystemInstruction = `Você é o Assistente IA do aplicativo Alta Performance.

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

      const fullSystemInstruction = context
        ? `${baseSystemInstruction}\n\n${context}`
        : baseSystemInstruction;

      const messages: Array<{ role: 'system' | 'user' | 'assistant'; content: string }> = [
        { role: 'system', content: fullSystemInstruction }
      ];

      if (Array.isArray(history)) {
        const slicedHistory = history.slice(-10);
        for (const item of slicedHistory) {
          if (item && item.content && (item.sender === 'user' || item.sender === 'assistant')) {
            messages.push({
              role: item.sender === 'user' ? 'user' : 'assistant',
              content: String(item.content)
            });
          }
        }
      }

      messages.push({
        role: 'user',
        content: message.trim()
      });

      const completion = await openai.chat.completions.create({
        model: 'gpt-4o-mini',
        messages
      });

      const answerText = completion.choices[0]?.message?.content;
      if (!answerText || !answerText.trim()) {
        return res.status(500).json({
          error: 'resposta_vazia',
          message: 'A OpenAI não retornou texto para esta pergunta.'
        });
      }

      return res.json({
        answer: answerText.trim(),
        provider: 'openai',
        model: 'GPT-4o mini'
      });
    } catch (err: any) {
      console.error('Erro na API OpenAI no servidor:', err);
      const errMsg = err?.message || String(err);

      if (
        errMsg.includes('API key') ||
        errMsg.includes('401') ||
        errMsg.includes('403') ||
        errMsg.includes('incorrect_api_key')
      ) {
        return res.status(401).json({
          error: 'chave_invalida',
          message: 'A chave de API da OpenAI configurada no servidor é inválida ou expirou.'
        });
      } else if (
        errMsg.includes('429') ||
        errMsg.includes('rate_limit') ||
        errMsg.includes('insufficient_quota')
      ) {
        return res.status(429).json({
          error: 'limite_api',
          message: 'O limite de requisições da API da OpenAI foi atingido. Tente novamente em alguns instantes.'
        });
      } else if (
        errMsg.includes('ETIMEDOUT') ||
        errMsg.includes('ECONNRESET') ||
        errMsg.includes('timeout')
      ) {
        return res.status(504).json({
          error: 'tempo_limite',
          message: 'Tempo limite excedido ao comunicar com os servidores da OpenAI.'
        });
      }

      return res.status(500).json({
        error: 'erro_interno',
        message: `Falha ao obter resposta da OpenAI: ${errMsg}`
      });
    }
  });

  // API endpoint para comunicação com o Gemini
  app.post('/api/ai/gemini', async (req, res) => {
    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey || !apiKey.trim() || apiKey === 'MY_GEMINI_API_KEY') {
        return res.status(400).json({
          error: 'chave_ausente',
          message:
            'Chave de API do Gemini não configurada no servidor. Por favor, configure GEMINI_API_KEY no painel de Segredos do AI Studio.'
        });
      }

      const { message, history, context } = req.body;
      if (!message || typeof message !== 'string' || !message.trim()) {
        return res.status(400).json({
          error: 'mensagem_invalida',
          message: 'A mensagem enviada é inválida ou está vazia.'
        });
      }

      const ai = new GoogleGenAI({
        apiKey: apiKey.trim(),
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build'
          }
        }
      });

      const baseSystemInstruction = `Você é o Assistente IA do aplicativo Alta Performance.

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

      const fullSystemInstruction = context
        ? `${baseSystemInstruction}\n\n${context}`
        : baseSystemInstruction;

      const contents: Array<{ role: 'user' | 'model'; parts: Array<{ text: string }> }> = [];

      if (Array.isArray(history)) {
        const slicedHistory = history.slice(-10);
        for (const item of slicedHistory) {
          if (item && item.content && (item.sender === 'user' || item.sender === 'assistant')) {
            contents.push({
              role: item.sender === 'user' ? 'user' : 'model',
              parts: [{ text: String(item.content) }]
            });
          }
        }
      }

      contents.push({
        role: 'user',
        parts: [{ text: message.trim() }]
      });

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents,
        config: {
          systemInstruction: fullSystemInstruction
        }
      });

      const answerText = response.text;
      if (!answerText || !answerText.trim()) {
        return res.status(500).json({
          error: 'resposta_vazia',
          message: 'O Gemini não retornou texto para esta pergunta.'
        });
      }

      return res.json({
        answer: answerText.trim(),
        provider: 'gemini'
      });
    } catch (err: any) {
      console.error('Erro na API Gemini no servidor:', err);
      const errMsg = err?.message || String(err);

      if (
        errMsg.includes('API key') ||
        errMsg.includes('401') ||
        errMsg.includes('403') ||
        errMsg.includes('UNAUTHENTICATED')
      ) {
        return res.status(401).json({
          error: 'chave_invalida',
          message:
            'A chave de API do Gemini configurada no servidor é inválida ou expirou.'
        });
      } else if (
        errMsg.includes('429') ||
        errMsg.includes('RESOURCE_EXHAUSTED') ||
        errMsg.includes('quota')
      ) {
        return res.status(429).json({
          error: 'limite_api',
          message:
            'O limite de requisições da API do Gemini foi atingido. Tente novamente em alguns instantes.'
        });
      } else if (
        errMsg.includes('ETIMEDOUT') ||
        errMsg.includes('ECONNRESET') ||
        errMsg.includes('timeout')
      ) {
        return res.status(504).json({
          error: 'tempo_limite',
          message: 'Tempo limite excedido ao comunicar com os servidores do Gemini.'
        });
      }

      return res.status(500).json({
        error: 'erro_interno',
        message: `Falha ao obter resposta do Gemini: ${errMsg}`
      });
    }
  });

  // Configuração do Vite Middleware em desenvolvimento
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Servidor rodando em http://0.0.0.0:${PORT}`);
  });
}

startServer();
