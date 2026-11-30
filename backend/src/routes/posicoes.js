import { Router } from 'express';

import { db } from '../db.js';
import { HttpError, naoEncontrado } from '../erros.js';
import { idDaRota, numeroPositivo, obrigatorio, texto, validar } from '../validacao.js';
import { ativoParaJson } from './ativos.js';
import { buscarUsuario } from './usuarios.js';

const SELECT_POSICAO = `
  SELECT p.*, a.ticker, a.nome, a.tipo, a.risco, a.descricao, a.fonte_cotacao, a.codigo_cotacao
  FROM posicoes p JOIN ativos a ON a.id = p.ativo_id`;

const paraJson = (p) => ({
  id: p.id,
  usuarioId: p.usuario_id,
  quantidade: p.quantidade,
  precoMedio: p.preco_medio,
  valorInvestido: Math.round(p.quantidade * p.preco_medio * 100) / 100,
  criadoEm: p.criado_em,
  atualizadoEm: p.atualizado_em,
  ativo: ativoParaJson({ ...p, id: p.ativo_id }),
});

function buscarPosicao(id) {
  const posicao = db.prepare(`${SELECT_POSICAO} WHERE p.id = ?`).get(id);
  if (!posicao) throw naoEncontrado('Posição');
  return posicao;
}

/** Rotas aninhadas no usuário: /usuarios/:usuarioId/posicoes */
export const posicoesDoUsuarioRouter = Router({ mergeParams: true });

// GET /usuarios/:usuarioId/posicoes → carteira simulada
posicoesDoUsuarioRouter.get('/', (req, res) => {
  const usuarioId = idDaRota(req.params.usuarioId, 'usuarioId');
  buscarUsuario(usuarioId);
  const linhas = db
    .prepare(`${SELECT_POSICAO} WHERE p.usuario_id = ? ORDER BY p.quantidade * p.preco_medio DESC`)
    .all(usuarioId);
  res.json(linhas.map(paraJson));
});

// POST /usuarios/:usuarioId/posicoes → registra uma compra simulada
posicoesDoUsuarioRouter.post('/', (req, res) => {
  const usuarioId = idDaRota(req.params.usuarioId, 'usuarioId');
  buscarUsuario(usuarioId);
  validar(req.body, {
    ticker: [obrigatorio, texto(2, 12)],
    quantidade: [obrigatorio, numeroPositivo],
    precoMedio: [obrigatorio, numeroPositivo],
  });
  const { ticker, quantidade, precoMedio } = req.body;

  const ativo = db.prepare('SELECT id FROM ativos WHERE ticker = ? COLLATE NOCASE').get(ticker.trim());
  if (!ativo) throw new HttpError(404, 'Ativo não encontrado no catálogo.', { ticker: 'Ticker desconhecido.' });

  const existente = db.prepare('SELECT id FROM posicoes WHERE usuario_id = ? AND ativo_id = ?').get(usuarioId, ativo.id);
  if (existente) {
    throw new HttpError(409, 'Você já tem este ativo na carteira. Edite a posição existente.', {
      posicaoId: existente.id,
    });
  }

  const { lastInsertRowid } = db
    .prepare('INSERT INTO posicoes (usuario_id, ativo_id, quantidade, preco_medio) VALUES (?, ?, ?, ?)')
    .run(usuarioId, ativo.id, quantidade, precoMedio);

  const criada = buscarPosicao(Number(lastInsertRowid));
  res.status(201).location(`/api/posicoes/${criada.id}`).json(paraJson(criada));
});

/** Rotas diretas: /posicoes/:id */
export const posicoesRouter = Router();

// GET /posicoes/:id
posicoesRouter.get('/:id', (req, res) => {
  res.json(paraJson(buscarPosicao(idDaRota(req.params.id))));
});

// PATCH /posicoes/:id → altera quantidade e/ou preço médio
posicoesRouter.patch('/:id', (req, res) => {
  const id = idDaRota(req.params.id);
  const atual = buscarPosicao(id);
  validar(req.body, { quantidade: [numeroPositivo], precoMedio: [numeroPositivo] }, { parcial: true });
  if (req.body?.quantidade === undefined && req.body?.precoMedio === undefined) {
    throw new HttpError(400, 'Envie quantidade e/ou precoMedio.');
  }

  db.prepare(
    `UPDATE posicoes SET quantidade = ?, preco_medio = ?, atualizado_em = datetime('now') WHERE id = ?`,
  ).run(req.body.quantidade ?? atual.quantidade, req.body.precoMedio ?? atual.preco_medio, id);

  res.json(paraJson(buscarPosicao(id)));
});

// DELETE /posicoes/:id → remove o ativo da carteira (venda total simulada)
posicoesRouter.delete('/:id', (req, res) => {
  const id = idDaRota(req.params.id);
  buscarPosicao(id);
  db.prepare('DELETE FROM posicoes WHERE id = ?').run(id);
  res.status(204).end();
});
