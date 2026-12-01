export async function getUserLogin(n: string): Promise<string> {
  const response = await fetch(`https://nd.kodaktor.ru/users/${encodeURIComponent(n)}`);
  const data = (await response.json()) as { login: string };

  return data.login;
}
