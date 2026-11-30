import { Router } from 'express';

import { db } from '../db.js';
import { HttpError, naoEncontrado } from '../erros.js';
import { email, idDaRota, obrigatorio, texto, umDe, validar } from '../validacao.js';

export const OBJETIVOS = ['liberdade', 'imovel', 'inflacao', 'tecnologia'];
export const PERFIS_RISCO = ['conservador', 'moderado', 'arrojado'];
export const EXPERIENCIAS = ['iniciante', 'curioso', 'praticante'];

const regras = {
  nome: [obrigatorio, texto(2, 60)],
  email: [obrigatorio, email],
  objetivo: [obrigatorio, umDe(OBJETIVOS)],
  perfilRisco: [obrigatorio, umDe(PERFIS_RISCO)],
  experiencia: [obrigatorio, umDe(EXPERIENCIAS)],
};

const paraJson = (u) => ({
  id: u.id,
  nome: u.nome,
  email: u.email,
  objetivo: u.objetivo,
  perfilRisco: u.perfil_risco,
  experiencia: u.experiencia,
  xp: u.xp,
  criadoEm: u.criado_em,
  atualizadoEm: u.atualizado_em,
});

/** Dias seguidos (até hoje ou ontem) com pelo menos uma lição concluída. */
function calcularSequencia(usuarioId) {
  const dias = db
    .prepare(
      `SELECT DISTINCT date(concluida_em, 'localtime') AS dia FROM progresso
       WHERE usuario_id = ? ORDER BY dia DESC`,
    )
    .all(usuarioId)
    .map((r) => r.dia);

  const dia = (offset) => {
    const d = new Date();
    d.setDate(d.getDate() - offset);
    return d.toLocaleDateString('sv-SE'); // AAAA-MM-DD no fuso local
  };

  const inicio = dias[0] === dia(0) ? 0 : dias[0] === dia(1) ? 1 : -1;
  if (inicio < 0) return 0;
  let sequencia = 0;
  while (dias[sequencia] === dia(inicio + sequencia)) sequencia++;
  return sequencia;
}

function estatisticas(usuarioId, xp) {
  const licoes = db
    .prepare(
      `SELECT (SELECT COUNT(*) FROM progresso WHERE usuario_id = ?) AS concluidas,
              (SELECT COUNT(*) FROM licoes) AS total,
              (SELECT COALESCE(SUM(estrelas), 0) FROM progresso WHERE usuario_id = ?) AS estrelas`,
    )
    .get(usuarioId, usuarioId);
  const carteira = db
    .prepare(
      `SELECT COUNT(*) AS posicoes, COALESCE(SUM(quantidade * preco_medio), 0) AS valorInvestido
       FROM posicoes WHERE usuario_id = ?`,
    )
    .get(usuarioId);
  const { ranking } = db.prepare('SELECT COUNT(*) + 1 AS ranking FROM usuarios WHERE xp > ?').get(xp);

  return {
    licoesConcluidas: licoes.concluidas,
    totalLicoes: licoes.total,
    estrelas: licoes.estrelas,
    posicoes: carteira.posicoes,
    valorInvestido: Math.round(carteira.valorInvestido * 100) / 100,
    ranking,
    sequenciaDias: calcularSequencia(usuarioId),
  };
}

export function buscarUsuario(id) {
  const usuario = db.prepare('SELECT * FROM usuarios WHERE id = ?').get(id);
  if (!usuario) throw naoEncontrado('Usuário');
  return usuario;
}

export const usuariosRouter = Router();

// GET /usuarios?busca=&email= → ranking por XP (com filtro por nome ou e-mail exato)
usuariosRouter.get('/', (req, res) => {
  const busca = typeof req.query.busca === 'string' ? req.query.busca.trim() : '';
  const emailExato = typeof req.query.email === 'string' ? req.query.email.trim() : '';

  const linhas = db
    .prepare(
      `SELECT u.*, (SELECT COUNT(*) + 1 FROM usuarios o WHERE o.xp > u.xp) AS ranking,
              (SELECT COUNT(*) FROM progresso p WHERE p.usuario_id = u.id) AS licoes_concluidas
       FROM usuarios u
       WHERE (:busca = '' OR u.nome LIKE '%' || :busca || '%')
         AND (:email = '' OR u.email = :email COLLATE NOCASE)
       ORDER BY u.xp DESC, u.nome ASC`,
    )
    .all({ busca, email: emailExato });

  res.json(linhas.map((u) => ({ ...paraJson(u), ranking: u.ranking, licoesConcluidas: u.licoes_concluidas })));
});

// GET /usuarios/:id → perfil + estatísticas
usuariosRouter.get('/:id', (req, res) => {
  const usuario = buscarUsuario(idDaRota(req.params.id));
  res.json({ ...paraJson(usuario), estatisticas: estatisticas(usuario.id, usuario.xp) });
});

// POST /usuarios → cadastro
usuariosRouter.post('/', (req, res) => {
  validar(req.body, regras);
  const { nome, email: mail, objetivo, perfilRisco, experiencia } = req.body;

  const existente = db.prepare('SELECT id FROM usuarios WHERE email = ? COLLATE NOCASE').get(mail.trim());
  if (existente) throw new HttpError(409, 'Já existe um usuário com este e-mail.', { email: 'E-mail já cadastrado.' });

  const { lastInsertRowid } = db
    .prepare(
      `INSERT INTO usuarios (nome, email, objetivo, perfil_risco, experiencia)
       VALUES (?, ?, ?, ?, ?)`,
    )
    .run(nome.trim(), mail.trim().toLowerCase(), objetivo, perfilRisco, experiencia);

  const criado = buscarUsuario(Number(lastInsertRowid));
  res.status(201).location(`/api/usuarios/${criado.id}`).json({ ...paraJson(criado), estatisticas: estatisticas(criado.id, criado.xp) });
});

// PUT /usuarios/:id → atualização completa do perfil
usuariosRouter.put('/:id', (req, res) => {
  const id = idDaRota(req.params.id);
  buscarUsuario(id);
  validar(req.body, regras);
  const { nome, email: mail, objetivo, perfilRisco, experiencia } = req.body;

  const outro = db.prepare('SELECT id FROM usuarios WHERE email = ? COLLATE NOCASE AND id <> ?').get(mail.trim(), id);
  if (outro) throw new HttpError(409, 'Este e-mail já pertence a outro usuário.', { email: 'E-mail já cadastrado.' });

  db.prepare(
    `UPDATE usuarios SET nome = ?, email = ?, objetivo = ?, perfil_risco = ?, experiencia = ?,
            atualizado_em = datetime('now')
     WHERE id = ?`,
  ).run(nome.trim(), mail.trim().toLowerCase(), objetivo, perfilRisco, experiencia, id);

  const atualizado = buscarUsuario(id);
  res.json({ ...paraJson(atualizado), estatisticas: estatisticas(id, atualizado.xp) });
});

// DELETE /usuarios/:id → exclui a conta (posições e progresso saem em cascata)
usuariosRouter.delete('/:id', (req, res) => {
  const id = idDaRota(req.params.id);
  buscarUsuario(id);
  db.prepare('DELETE FROM usuarios WHERE id = ?').run(id);
  res.status(204).end();
});
