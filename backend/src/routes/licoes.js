import { Router } from 'express';

import { db, transacao } from '../db.js';
import { HttpError, naoEncontrado } from '../erros.js';
import { idDaRota, inteiroEntre, obrigatorio, validar } from '../validacao.js';
import { buscarUsuario } from './usuarios.js';

export const NIVEIS = ['iniciante', 'intermediario', 'avancado'];

const paraJson = (l, completa = false) => ({
  id: l.id,
  ordem: l.ordem,
  titulo: l.titulo,
  nivel: l.nivel,
  resumo: l.resumo,
  duracaoMin: l.duracao_min,
  xp: l.xp,
  concluida: l.estrelas != null,
  estrelas: l.estrelas ?? 0,
  ...(completa && {
    conteudo: l.conteudo,
    analogia: l.analogia,
    pergunta: l.pergunta,
    opcoes: JSON.parse(l.opcoes),
  }),
});

/** Converte `?usuarioId=` (opcional) em número ou 0. */
const usuarioDaQuery = (valor) => (valor === undefined ? 0 : idDaRota(valor, 'usuarioId'));

export const licoesRouter = Router();

// GET /licoes?nivel=&busca=&usuarioId= → trilha com o status de cada lição para o usuário
licoesRouter.get('/', (req, res) => {
  const { nivel = '', busca = '' } = req.query;
  if (nivel && !NIVEIS.includes(nivel)) {
    throw new HttpError(400, `Nível inválido. Use: ${NIVEIS.join(', ')}.`);
  }
  const linhas = db
    .prepare(
      `SELECT l.*, p.estrelas FROM licoes l
       LEFT JOIN progresso p ON p.licao_id = l.id AND p.usuario_id = :usuario
       WHERE (:nivel = '' OR l.nivel = :nivel)
         AND (:busca = '' OR l.titulo LIKE '%' || :busca || '%' OR l.resumo LIKE '%' || :busca || '%')
       ORDER BY l.ordem`,
    )
    .all({ usuario: usuarioDaQuery(req.query.usuarioId), nivel, busca: String(busca).trim() });
  res.json(linhas.map((l) => paraJson(l)));
});

// GET /licoes/:id?usuarioId= → conteúdo completo + quiz (sem a resposta certa)
licoesRouter.get('/:id', (req, res) => {
  const licao = db
    .prepare(
      `SELECT l.*, p.estrelas FROM licoes l
       LEFT JOIN progresso p ON p.licao_id = l.id AND p.usuario_id = ?
       WHERE l.id = ?`,
    )
    .get(usuarioDaQuery(req.query.usuarioId), idDaRota(req.params.id));
  if (!licao) throw naoEncontrado('Lição');
  res.json(paraJson(licao, true));
});

export const progressoRouter = Router({ mergeParams: true });

// POST /usuarios/:usuarioId/progresso → corrige o quiz; se acertou, grava a conclusão e soma XP
progressoRouter.post('/', (req, res) => {
  const usuarioId = idDaRota(req.params.usuarioId, 'usuarioId');
  buscarUsuario(usuarioId);
  validar(req.body, {
    licaoId: [obrigatorio, inteiroEntre(1, Number.MAX_SAFE_INTEGER)],
    resposta: [obrigatorio, inteiroEntre(0, 3)],
    tentativa: [obrigatorio, inteiroEntre(1, 99)],
  });
  const { licaoId, resposta, tentativa } = req.body;

  const licao = db.prepare('SELECT * FROM licoes WHERE id = ?').get(licaoId);
  if (!licao) throw naoEncontrado('Lição');

  if (resposta !== licao.resposta_certa) {
    return res.json({ correta: false, xpGanho: 0, estrelas: 0 });
  }

  const estrelas = Math.max(1, 4 - tentativa); // 3 na 1ª tentativa, 2 na 2ª, 1 depois
  const resultado = transacao(() => {
    const anterior = db
      .prepare('SELECT * FROM progresso WHERE usuario_id = ? AND licao_id = ?')
      .get(usuarioId, licaoId);

    if (anterior) {
      // Refazer lição: guarda a melhor nota, sem XP de novo
      db.prepare(
        `UPDATE progresso SET estrelas = MAX(estrelas, ?), tentativas = tentativas + 1, concluida_em = datetime('now')
         WHERE id = ?`,
      ).run(estrelas, anterior.id);
      return { status: 200, xpGanho: 0 };
    }
    db.prepare('INSERT INTO progresso (usuario_id, licao_id, estrelas) VALUES (?, ?, ?)').run(
      usuarioId,
      licaoId,
      estrelas,
    );
    db.prepare("UPDATE usuarios SET xp = xp + ?, atualizado_em = datetime('now') WHERE id = ?").run(
      licao.xp,
      usuarioId,
    );
    return { status: 201, xpGanho: licao.xp };
  });

  const { xp } = buscarUsuario(usuarioId);
  res.status(resultado.status).json({ correta: true, estrelas, xpGanho: resultado.xpGanho, xpTotal: xp });
});

// DELETE /usuarios/:usuarioId/progresso/:licaoId → zera a lição (devolve o XP ganho)
progressoRouter.delete('/:licaoId', (req, res) => {
  const usuarioId = idDaRota(req.params.usuarioId, 'usuarioId');
  const licaoId = idDaRota(req.params.licaoId, 'licaoId');
  buscarUsuario(usuarioId);

  const progresso = db
    .prepare(
      `SELECT p.id, l.xp FROM progresso p JOIN licoes l ON l.id = p.licao_id
       WHERE p.usuario_id = ? AND p.licao_id = ?`,
    )
    .get(usuarioId, licaoId);
  if (!progresso) throw naoEncontrado('Progresso da lição');

  transacao(() => {
    db.prepare('DELETE FROM progresso WHERE id = ?').run(progresso.id);
    db.prepare("UPDATE usuarios SET xp = MAX(0, xp - ?), atualizado_em = datetime('now') WHERE id = ?").run(
      progresso.xp,
      usuarioId,
    );
  });
  res.status(204).end();
});

