// Apaga todas as tabelas e recria o banco com os dados iniciais.
// Uso: npm run db:reset
import { caminhoBanco, db, inicializarBanco } from '../db.js';

db.exec(`
  PRAGMA foreign_keys = OFF;
  DROP TABLE IF EXISTS progresso;
  DROP TABLE IF EXISTS posicoes;
  DROP TABLE IF EXISTS licoes;
  DROP TABLE IF EXISTS ativos;
  DROP TABLE IF EXISTS usuarios;
  PRAGMA foreign_keys = ON;
`);
inicializarBanco({ forcarSeed: true });
console.log(`Banco recriado em ${caminhoBanco}`);
