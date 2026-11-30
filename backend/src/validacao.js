import { HttpError } from './erros.js';

/**
 * Validador simples: cada regra devolve uma mensagem de erro ou null.
 * Junta todos os erros e responde 400 de uma vez, campo a campo.
 */
export function validar(dados, regras, { parcial = false } = {}) {
  const detalhes = {};
  for (const [campo, regrasDoCampo] of Object.entries(regras)) {
    const valor = dados?.[campo];
    if (valor === undefined && parcial) continue;
    for (const regra of regrasDoCampo) {
      const mensagem = regra(valor);
      if (mensagem) {
        detalhes[campo] = mensagem;
        break;
      }
    }
  }
  if (Object.keys(detalhes).length > 0) {
    throw new HttpError(400, 'Dados inválidos.', detalhes);
  }
}

export const obrigatorio = (v) =>
  v === undefined || v === null || (typeof v === 'string' && v.trim() === '') ? 'Campo obrigatório.' : null;

export const texto = (min, max) => (v) =>
  typeof v !== 'string' || v.trim().length < min || v.trim().length > max
    ? `Deve ter entre ${min} e ${max} caracteres.`
    : null;

export const email = (v) =>
  typeof v !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? 'E-mail inválido.' : null;

export const umDe = (opcoes) => (v) => (opcoes.includes(v) ? null : `Use um destes valores: ${opcoes.join(', ')}.`);

export const numeroPositivo = (v) =>
  typeof v !== 'number' || !Number.isFinite(v) || v <= 0 ? 'Deve ser um número maior que zero.' : null;

export const inteiroEntre = (min, max) => (v) =>
  !Number.isInteger(v) || v < min || v > max ? `Deve ser um inteiro entre ${min} e ${max}.` : null;

/** Converte `:id` da URL em inteiro positivo ou responde 400. */
export function idDaRota(valor, nome = 'id') {
  const id = Number(valor);
  if (!Number.isInteger(id) || id <= 0) {
    throw new HttpError(400, `O parâmetro ${nome} deve ser um número inteiro positivo.`);
  }
  return id;
}
