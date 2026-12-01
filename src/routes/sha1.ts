import { Router } from 'express';

import { sha1 } from '../services/sha1.js';

export const sha1Router = Router();

sha1Router.get('/sha1/:input/', (req, res) => {
  res.set('Content-Type', 'text/plain; charset=utf-8').send(sha1(req.params.input));
});
