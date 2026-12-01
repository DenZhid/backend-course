import { Router } from 'express';

import { fetchPage } from '../services/fetch.js';

export const fetchRouter = Router();

fetchRouter.get('/fetch/', (_req, res) => {
  res.status(200);
  res.setHeader('Content-Type', 'text/html; charset=UTF-8');
  res.end(fetchPage());
});
