import { Router } from 'express';
import multer from 'multer';

import { pngSize } from '../services/size2json.js';

const upload = multer();

export const size2jsonRouter = Router();

size2jsonRouter.post('/size2json/', upload.single('image'), (req, res) => {
  const file = req.file;

  if (!file) {
    res.status(400).set('Content-Type', 'text/plain; charset=utf-8').send('image is required');
    return;
  }

  res.json(pngSize(file.buffer));
});
