import { Router } from 'express';

import { getUserLogin } from '../services/id.js';

export const idRouter = Router();

idRouter.get('/id/:n', async (req, res) => {
  const login = await getUserLogin(req.params.n);

  res.set('Content-Type', 'text/plain; charset=utf-8').send(login);
});
