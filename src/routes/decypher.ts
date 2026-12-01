import { Router, type Request } from 'express';
import multer from 'multer';

import { decipher } from '../services/decypher.js';

const upload = multer();

export const decypherRouter = Router();

decypherRouter.post(
  '/decypher/',
  upload.fields([
    { name: 'key', maxCount: 1 },
    { name: 'secret', maxCount: 1 },
  ]),
  (req, res) => {
    const key = readPart(req, 'key');
    const secret = readPart(req, 'secret');

    if (!key || !secret) {
      res
        .status(400)
        .set('Content-Type', 'text/plain; charset=utf-8')
        .send('key and secret are required');
      return;
    }

    try {
      res.set('Content-Type', 'text/plain; charset=utf-8').send(decipher(key, secret));
    } catch {
      res.status(400).set('Content-Type', 'text/plain; charset=utf-8').send('unable to decipher');
    }
  },
);

function readPart(req: Request, name: 'key' | 'secret'): Buffer | undefined {
  const files = req.files as Record<string, Express.Multer.File[] | undefined> | undefined;
  const file = files?.[name]?.[0];

  if (file?.buffer.length) {
    return file.buffer;
  }

  const bodyValue = req.body?.[name];

  if (typeof bodyValue === 'string' && bodyValue.length > 0) {
    return Buffer.from(bodyValue);
  }

  return undefined;
}
