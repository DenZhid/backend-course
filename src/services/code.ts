import fs from 'node:fs';
import path from 'node:path';

export function openAppSource(): fs.ReadStream {
  const candidates = [
    path.resolve(__dirname, '../app.ts'),
    path.resolve(__dirname, '../../src/app.ts'),
  ];
  const filePath = candidates.find(candidate => fs.existsSync(candidate)) ?? candidates[0];

  return fs.createReadStream(filePath);
}
