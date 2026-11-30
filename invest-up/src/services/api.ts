import { API_KEY, obterApiUrl } from '@/config';

/** Erro devolvido pelo backend (ou falha de conexão, com status 0). */
export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
    public detalhes?: Record<string, string>,
  ) {
    super(message);
  }
}

const TEMPO_LIMITE_MS = 10_000;

/** Chamada HTTP ao backend com fetch: JSON na ida e na volta, erros padronizados. */
async function requisicao<T>(metodo: string, caminho: string, corpo?: unknown): Promise<T> {
  const controle = new AbortController();
  const timer = setTimeout(() => controle.abort(), TEMPO_LIMITE_MS);

  let resposta: Response;
  try {
    resposta = await fetch(`${obterApiUrl()}${caminho}`, {
      method: metodo,
      headers: {
        ...(corpo === undefined ? {} : { 'Content-Type': 'application/json' }),
        ...(API_KEY ? { 'X-Api-Key': API_KEY } : {}),
      },
      body: corpo === undefined ? undefined : JSON.stringify(corpo),
      signal: controle.signal,
    });
  } catch {
    throw new ApiError(0, 'Não foi possível falar com o servidor. Verifique se o backend está rodando e se o celular está na mesma rede.');
  } finally {
    clearTimeout(timer);
  }

  if (resposta.status === 204) return undefined as T;

  const dados = await resposta.json().catch(() => null);
  if (!resposta.ok) {
    throw new ApiError(resposta.status, dados?.erro ?? `Erro ${resposta.status} no servidor.`, dados?.detalhes);
  }
  return dados as T;
}

export const api = {
  get: <T>(caminho: string) => requisicao<T>('GET', caminho),
  post: <T>(caminho: string, corpo: unknown) => requisicao<T>('POST', caminho, corpo),
  put: <T>(caminho: string, corpo: unknown) => requisicao<T>('PUT', caminho, corpo),
  patch: <T>(caminho: string, corpo: unknown) => requisicao<T>('PATCH', caminho, corpo),
  delete: (caminho: string) => requisicao<void>('DELETE', caminho),
};

/** Confere se há um backend do Invest Up respondendo neste endereço (GET /saude). */
export async function testarConexao(url: string, tempoLimiteMs = 5_000) {
  const controle = new AbortController();
  const timer = setTimeout(() => controle.abort(), tempoLimiteMs);
  try {
    const resposta = await fetch(`${url}/saude`, { signal: controle.signal });
    const dados = await resposta.json().catch(() => null);
    if (!resposta.ok || dados?.app !== 'invest-up') {
      throw new Error('O endereço respondeu, mas não é o backend do Invest Up.');
    }
  } catch (erro) {
    if (erro instanceof Error && erro.message.startsWith('O endereço')) throw erro;
    throw new Error('Sem resposta neste endereço. Confira o IP, se o backend está rodando e se o celular está na mesma Wi-Fi.');
  } finally {
    clearTimeout(timer);
  }
}

/** Monta `?a=1&b=2` ignorando valores vazios. */
export function query(params: Record<string, string | number | undefined>) {
  const partes = Object.entries(params)
    .filter(([, v]) => v !== undefined && v !== '')
    .map(([k, v]) => `${k}=${encodeURIComponent(String(v))}`);
  return partes.length ? `?${partes.join('&')}` : '';
}

/** Mensagem amigável para qualquer erro. */
export function mensagemDeErro(erro: unknown) {
  if (erro instanceof Error) return erro.message;
  return 'Algo deu errado. Tente novamente.';
}
