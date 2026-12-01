import { raw, Router } from 'express';
import multer from 'multer';

import { gzipBuffer } from '../services/zipper.js';

const upload = multer();

export const zipperRouter = Router();

zipperRouter.post(
  '/zipper',
  (req, res, next) => {
    const contentType = req.headers['content-type'] ?? '';

    if (contentType.includes('multipart/form-data')) {
      upload.any()(req, res, next);
      return;
    }

    raw({ type: () => true, limit: '50mb' })(req, res, next);
  },
  async (req, res) => {
    const uploaded = Array.isArray(req.files) ? req.files[0] : undefined;
    const input = uploaded?.buffer ?? (Buffer.isBuffer(req.body) ? req.body : Buffer.alloc(0));

    if (!input.length) {
      res.status(400).set('Content-Type', 'text/plain; charset=utf-8').send('file is required');
      return;
    }

    const compressed = await gzipBuffer(input);
    const filename = `${uploaded?.originalname ?? 'file'}.gz`;

    res.set({
      'Content-Type': 'application/gzip',
      'Content-Disposition': `attachment; filename="${filename}"`,
    });
    res.send(compressed);
  },
);
