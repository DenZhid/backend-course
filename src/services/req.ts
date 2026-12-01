import http from 'node:http';

export function readHttpResource(addr: string): Promise<string> {
  return new Promise((resolve, reject) => {
    http
      .get(addr, response => {
        const chunks: Buffer[] = [];

        response.on('data', (chunk: Buffer) => {
          chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
        });
        response.on('end', () => {
          resolve(Buffer.concat(chunks).toString('utf8'));
        });
        response.on('error', reject);
      })
      .on('error', reject);
  });
}
