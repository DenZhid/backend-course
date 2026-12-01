import { Router } from 'express';

import { moscowHour } from '../services/hour.js';

export const hourRouter = Router();

hourRouter.get('/hour', (_req, res) => {
  res.set('Content-Type', 'text/plain; charset=utf-8').send(moscowHour());
});
