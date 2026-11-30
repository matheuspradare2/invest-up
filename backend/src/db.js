import { mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { fileURLToPath } from 'node:url';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const pastaDados = join(raiz, 'data');
export const caminhoBanco = process.env.DB_PATH ?? join(pastaDados, 'investup.db');

mkdirSync(dirname(caminhoBanco), { recursive: true });

/** Conexão única com o SQLite (arquivo em backend/data). */
export const db = new DatabaseSync(caminhoBanco);
db.exec('PRAGMA foreign_keys = ON;');

/** Cria as tabelas (se faltarem) e carrega os dados iniciais quando o banco está vazio. */
export function inicializarBanco({ forcarSeed = false } = {}) {
  db.exec(readFileSync(join(raiz, 'database', 'schema.sql'), 'utf8'));
  const { total } = db.prepare('SELECT COUNT(*) AS total FROM licoes').get();
  if (total === 0 || forcarSeed) {
    db.exec(readFileSync(join(raiz, 'database', 'seed.sql'), 'utf8'));
  }
}

/** Executa `fn` numa transação: tudo ou nada. */
export function transacao(fn) {
  db.exec('BEGIN');
  try {
    const resultado = fn();
    db.exec('COMMIT');
    return resultado;
  } catch (erro) {
    db.exec('ROLLBACK');
    throw erro;
  }
}
