import { promisify } from 'node:util';
import { gzip } from 'node:zlib';

const gzipAsync = promisify(gzip);

export function gzipBuffer(input: Buffer): Promise<Buffer> {
  return gzipAsync(input);
}
