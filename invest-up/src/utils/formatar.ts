const moeda = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
const numero = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 8 });

export const formatarMoeda = (valor: number) => moeda.format(valor);
export const formatarNumero = (valor: number) => numero.format(valor);

/** +1,23% / −0,45% */
export function formatarPercentual(valor: number, comSinal = true) {
  const texto = `${Math.abs(valor).toFixed(2).replace('.', ',')}%`;
  if (!comSinal) return texto;
  return `${valor >= 0 ? '+' : '−'}${texto}`;
}

/** Aceita "1.234,56", "1234.56" ou "10" e devolve número (NaN se inválido). */
export function lerNumero(texto: string) {
  const limpo = texto.trim().replace(/\s/g, '');
  if (!limpo) return NaN;
  const normalizado = limpo.includes(',') ? limpo.replace(/\./g, '').replace(',', '.') : limpo;
  return /^\d+(\.\d+)?$/.test(normalizado) ? Number(normalizado) : NaN;
}

/** Número → texto editável com vírgula (ex.: 35.5 → "35,50"). */
export const numeroParaCampo = (valor: number, casas = 2) => valor.toFixed(casas).replace('.', ',');

export function formatarData(iso: string) {
  const data = new Date(iso.includes('T') ? iso : `${iso.replace(' ', 'T')}Z`);
  return Number.isNaN(data.getTime()) ? iso : data.toLocaleDateString('pt-BR');
}

export const iniciais = (nome: string) =>
  nome
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((parte) => parte[0]?.toUpperCase())
    .join('');
