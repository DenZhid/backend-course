import { raw, Router, type Request, type Response } from 'express';

import { readHttpResource } from '../services/req.js';

export const reqRouter = Router();

reqRouter.get('/req/', (req, res) => {
  void respond(req, res);
});

reqRouter.post('/req/', raw({ type: () => true, limit: '10mb' }), (req, res) => {
  void respond(req, res);
});

function extractAddr(req: Request): string | undefined {
  const queryAddr = req.query.addr;

  if (typeof queryAddr === 'string' && queryAddr.length > 0) {
    return queryAddr;
  }

  if (!Buffer.isBuffer(req.body) || req.body.length === 0) {
    return undefined;
  }

  const rawBody = req.body.toString('utf8').trim();
  const contentType = req.headers['content-type'] ?? '';

  if (contentType.includes('application/json')) {
    try {
      const parsed = JSON.parse(rawBody) as { addr?: unknown };

      if (typeof parsed.addr === 'string' && parsed.addr.length > 0) {
        return parsed.addr;
      }
    } catch {
      return rawBody;
    }

    return undefined;
  }

  if (contentType.includes('application/x-www-form-urlencoded')) {
    return new URLSearchParams(rawBody).get('addr') ?? undefined;
  }

  return rawBody;
}

async function respond(req: Request, res: Response): Promise<void> {
  const addr = extractAddr(req);

  if (!addr) {
    res.status(400).set('Content-Type', 'text/plain; charset=utf-8').send('addr is required');
    return;
  }

  try {
    const content = await readHttpResource(addr);
    res.set('Content-Type', 'text/plain; charset=utf-8').send(content);
  } catch {
    res.status(502).set('Content-Type', 'text/plain; charset=utf-8').send('bad gateway');
  }
}
