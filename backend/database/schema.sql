-- Invest Up — esquema do banco (SQLite)
-- 5 tabelas: usuarios, ativos, posicoes, licoes, progresso.
-- Relacionamentos:
--   usuarios 1:N posicoes N:1 ativos   (carteira simulada)
--   usuarios 1:N progresso N:1 licoes  (lições concluídas)

PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS usuarios (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  nome          TEXT    NOT NULL CHECK (length(nome) BETWEEN 2 AND 60),
  email         TEXT    NOT NULL UNIQUE COLLATE NOCASE,
  objetivo      TEXT    NOT NULL CHECK (objetivo IN ('liberdade', 'imovel', 'inflacao', 'tecnologia')),
  perfil_risco  TEXT    NOT NULL CHECK (perfil_risco IN ('conservador', 'moderado', 'arrojado')),
  experiencia   TEXT    NOT NULL CHECK (experiencia IN ('iniciante', 'curioso', 'praticante')),
  xp            INTEGER NOT NULL DEFAULT 0 CHECK (xp >= 0),
  criado_em     TEXT    NOT NULL DEFAULT (datetime('now')),
  atualizado_em TEXT    NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS ativos (
  id             INTEGER PRIMARY KEY AUTOINCREMENT,
  ticker         TEXT NOT NULL UNIQUE,
  nome           TEXT NOT NULL,
  tipo           TEXT NOT NULL CHECK (tipo IN ('acao', 'fii', 'etf', 'cripto')),
  risco          TEXT NOT NULL CHECK (risco IN ('baixo', 'medio', 'alto')),
  descricao      TEXT NOT NULL,
  -- De onde o app busca a cotação real: brapi.dev (B3) ou AwesomeAPI (cripto)
  fonte_cotacao  TEXT NOT NULL CHECK (fonte_cotacao IN ('brapi', 'awesomeapi')),
  codigo_cotacao TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS posicoes (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  usuario_id    INTEGER NOT NULL REFERENCES usuarios (id) ON DELETE CASCADE,
  ativo_id      INTEGER NOT NULL REFERENCES ativos (id) ON DELETE RESTRICT,
  quantidade    REAL    NOT NULL CHECK (quantidade > 0),
  preco_medio   REAL    NOT NULL CHECK (preco_medio > 0),
  criado_em     TEXT    NOT NULL DEFAULT (datetime('now')),
  atualizado_em TEXT    NOT NULL DEFAULT (datetime('now')),
  UNIQUE (usuario_id, ativo_id)
);

CREATE TABLE IF NOT EXISTS licoes (
  id              INTEGER PRIMARY KEY AUTOINCREMENT,
  ordem           INTEGER NOT NULL UNIQUE,
  titulo          TEXT    NOT NULL,
  nivel           TEXT    NOT NULL CHECK (nivel IN ('iniciante', 'intermediario', 'avancado')),
  resumo          TEXT    NOT NULL,
  conteudo        TEXT    NOT NULL,
  analogia        TEXT    NOT NULL,
  duracao_min     INTEGER NOT NULL CHECK (duracao_min > 0),
  xp              INTEGER NOT NULL CHECK (xp > 0),
  pergunta        TEXT    NOT NULL,
  opcoes          TEXT    NOT NULL, -- JSON: array de 4 strings
  resposta_certa  INTEGER NOT NULL CHECK (resposta_certa BETWEEN 0 AND 3)
);

CREATE TABLE IF NOT EXISTS progresso (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  usuario_id   INTEGER NOT NULL REFERENCES usuarios (id) ON DELETE CASCADE,
  licao_id     INTEGER NOT NULL REFERENCES licoes (id) ON DELETE CASCADE,
  estrelas     INTEGER NOT NULL CHECK (estrelas BETWEEN 1 AND 3),
  tentativas   INTEGER NOT NULL DEFAULT 1 CHECK (tentativas >= 1),
  concluida_em TEXT    NOT NULL DEFAULT (datetime('now')),
  UNIQUE (usuario_id, licao_id)
);

CREATE INDEX IF NOT EXISTS idx_posicoes_usuario ON posicoes (usuario_id);
CREATE INDEX IF NOT EXISTS idx_progresso_usuario ON progresso (usuario_id);
