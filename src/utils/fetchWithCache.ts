import fs from 'node:fs/promises';
import path from 'node:path';

const CACHE_DIR = path.resolve('./.cache');
const DEFAULT_TTL = 1000; // 12 horas

type Options = {
  ttl?: number;
};

export async function fetchWithCache<T>(url: string, cacheKey: string, options?: Options): Promise<T> {
  const ttl = options?.ttl || DEFAULT_TTL;
  const cachePath = path.join(CACHE_DIR, `${cacheKey}.json`);

  try {
    // Verifica se o cache já existe
    const data = await fs.readFile(cachePath, 'utf-8');
    const { timestamp, value } = JSON.parse(data);

    if (Date.now() - timestamp < ttl) {
      return value as T;
    }
  } catch {
    // Cache não existe ou expirou
  }

  const res = await fetch(url, {
    headers: { Accept: 'application/json' }
  });

  if (!res.ok) throw new Error(`Erro ao buscar dados: ${res.status}`);

  const value = await res.json();

  await fs.mkdir(CACHE_DIR, { recursive: true });
  await fs.writeFile(
    cachePath,
    JSON.stringify({ timestamp: Date.now(), value }, null, 2),
    'utf-8'
  );

  return value as T;
}
