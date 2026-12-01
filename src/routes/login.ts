import { Router } from 'express';

import { getLogin } from '../services/login.js';

export const loginRouter = Router();

loginRouter.get('/login', (_req, res) => {
  res.set('Content-Type', 'text/plain; charset=utf-8').send(getLogin());
});
