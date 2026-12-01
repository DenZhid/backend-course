import { getLogin } from './login.js';

export function buildResult(
  xTest: string,
  body: string,
): { message: string; 'x-result': string; 'x-body': string } {
  return {
    message: getLogin(),
    'x-result': xTest,
    'x-body': body,
  };
}
