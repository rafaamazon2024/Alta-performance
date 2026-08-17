import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { handleOpenAI, handleGemini } from './api/_lib/aiHandlers';

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.use(express.json({ limit: '10mb' }));

  // API endpoint para comunicação com a OpenAI.
  // A lógica vive em api/_lib/aiHandlers.ts, compartilhada com as
  // Serverless Functions da Vercel (api/ai/openai.ts).
  app.post('/api/ai/openai', async (req, res) => {
    const result = await handleOpenAI(req.body ?? {});
    res.status(result.status).json(result.body);
  });

  // API endpoint para comunicação com o Gemini (ver api/ai/gemini.ts).
  app.post('/api/ai/gemini', async (req, res) => {
    const result = await handleGemini(req.body ?? {});
    res.status(result.status).json(result.body);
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
