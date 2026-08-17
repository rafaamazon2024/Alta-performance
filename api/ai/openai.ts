import type { VercelRequest, VercelResponse } from '@vercel/node';
import { handleOpenAI } from '../_lib/aiHandlers.js';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({
      error: 'metodo_nao_permitido',
      message: 'Use POST para consultar o assistente.'
    });
  }

  const result = await handleOpenAI(req.body ?? {});
  return res.status(result.status).json(result.body);
}
