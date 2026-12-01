import { Router, text } from 'express';

import { buildResult } from '../services/result4.js';

export const result4Router = Router();

result4Router.all('/result4/', text({ type: () => true }), (req, res) => {
  const xTest = req.get('x-test') ?? '';

  res.json(buildResult(xTest, req.body));
});
