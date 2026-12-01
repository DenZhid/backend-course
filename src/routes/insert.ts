import { Router, urlencoded } from 'express';

import { insertUser } from '../services/insert.js';

export const insertRouter = Router();

insertRouter.post('/insert/', urlencoded({ extended: false }), async (req, res) => {
  const { login, password, URL: url } = req.body ?? {};

  if (typeof login !== 'string' || typeof password !== 'string' || typeof url !== 'string') {
    res
      .status(400)
      .set('Content-Type', 'text/plain; charset=utf-8')
      .send('login, password and URL are required');
    return;
  }

  try {
    await insertUser(url, login, password);
    res.status(200).set('Content-Type', 'text/plain; charset=utf-8').send('ok');
  } catch {
    res.status(502).set('Content-Type', 'text/plain; charset=utf-8').send('insert failed');
  }
});
