import type { VercelRequest, VercelResponse } from '@vercel/node';

// Rota de diagnostico: nao depende de nenhum import local nem de chaves.
// Se /api/ping responder e /api/ai/* falhar, o problema esta no modulo compartilhado.
export default function handler(_req: VercelRequest, res: VercelResponse) {
  return res.status(200).json({ ok: true, runtime: process.version });
}
