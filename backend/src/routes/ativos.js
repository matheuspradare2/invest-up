import { Router } from 'express';

import { db } from '../db.js';
import { HttpError, naoEncontrado } from '../erros.js';

export const TIPOS_ATIVO = ['acao', 'fii', 'etf', 'cripto'];

export const ativoParaJson = (a) => ({
  id: a.id,
  ticker: a.ticker,
  nome: a.nome,
  tipo: a.tipo,
  risco: a.risco,
  descricao: a.descricao,
  fonteCotacao: a.fonte_cotacao,
  codigoCotacao: a.codigo_cotacao,
});

export const ativosRouter = Router();

// GET /ativos?tipo=&busca= → catálogo do simulador
ativosRouter.get('/', (req, res) => {
  const { tipo = '', busca = '' } = req.query;
  if (tipo && !TIPOS_ATIVO.includes(tipo)) {
    throw new HttpError(400, `Tipo inválido. Use: ${TIPOS_ATIVO.join(', ')}.`);
  }
  const linhas = db
    .prepare(
      `SELECT * FROM ativos
       WHERE (:tipo = '' OR tipo = :tipo)
         AND (:busca = '' OR ticker LIKE '%' || :busca || '%' OR nome LIKE '%' || :busca || '%')
       ORDER BY tipo, ticker`,
    )
    .all({ tipo, busca: String(busca).trim() });
  res.json(linhas.map(ativoParaJson));
});

// GET /ativos/:ticker
ativosRouter.get('/:ticker', (req, res) => {
  const ativo = db.prepare('SELECT * FROM ativos WHERE ticker = ? COLLATE NOCASE').get(req.params.ticker);
  if (!ativo) throw naoEncontrado('Ativo');
  res.json(ativoParaJson(ativo));
});
