import { Router } from 'express';

import { openAppSource } from '../services/code.js';

export const codeRouter = Router();

codeRouter.get('/code/', (_req, res) => {
  res.set('Content-Type', 'text/plain; charset=utf-8');

  const stream = openAppSource();

  stream.on('error', () => {
    if (!res.headersSent) {
      res.status(500).end();
    }
  });
  stream.pipe(res);
});
