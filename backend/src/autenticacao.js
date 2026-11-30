import { createHash, timingSafeEqual } from 'node:crypto';

const resumo = (texto) => createHash('sha256').update(texto).digest();

/**
 * Chave de acesso opcional para quando a API fica exposta na internet.
 * Só entra em ação se a variável API_KEY estiver definida (no servidor: /etc/investup/api.env).
 * O app envia a chave no cabeçalho X-Api-Key (EXPO_PUBLIC_API_KEY no build).
 * O /saude continua aberto: é por ele que o app descobre o servidor.
 */
export function exigirChave(req, res, next) {
  const chave = process.env.API_KEY;
  if (!chave || req.path === '/saude' || req.method === 'OPTIONS') return next();
  // Compara os resumos em tempo constante, para o tempo de resposta não revelar a chave
  const recebida = req.get('x-api-key') ?? '';
  if (timingSafeEqual(resumo(recebida), resumo(chave))) return next();
  return res.status(401).json({ erro: 'Chave de acesso ausente ou inválida (cabeçalho X-Api-Key).' });
}

/**
 * Limite simples de requisições por IP (janela fixa de 1 minuto), sem dependências.
 * Protege o servidor de abuso e de tentativas em massa; o uso normal do app fica bem abaixo.
 */
export function limitarRequisicoes({ maximo = 300, janelaMs = 60_000 } = {}) {
  const contagem = new Map();
  setInterval(() => contagem.clear(), janelaMs).unref();
  return (req, res, next) => {
    const ip = req.ip ?? 'desconhecido';
    const total = (contagem.get(ip) ?? 0) + 1;
    contagem.set(ip, total);
    if (total > maximo) {
      res.set('Retry-After', String(Math.ceil(janelaMs / 1000)));
      return res.status(429).json({ erro: 'Muitas requisições. Tente de novo em um minuto.' });
    }
    return next();
  };
}
