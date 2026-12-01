import { privateDecrypt } from 'node:crypto';

export function decipher(key: Buffer, secret: Buffer): string {
  const payloads = [secret];
  const asText = secret.toString('utf8').trim();

  if (/^[A-Za-z0-9+/=]+$/.test(asText)) {
    const decoded = Buffer.from(asText, 'base64');

    if (decoded.length > 0 && !decoded.equals(secret)) {
      payloads.push(decoded);
    }
  }

  for (const payload of payloads) {
    try {
      return privateDecrypt(key, payload).toString('utf8');
    } catch {
      continue;
    }
  }

  throw new Error('unable to decipher');
}
