import { Router } from 'express';

import { taskSource } from '../services/promise.js';

export const promiseRouter = Router();

promiseRouter.get('/promise/', (_req, res) => {
  res.set('Content-Type', 'text/plain; charset=utf-8').send(taskSource());
});
