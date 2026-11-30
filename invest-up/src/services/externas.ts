import { BRAPI_TOKEN } from '@/config';

import type { Ativo } from './types';

/**
 * APIs externas (dados reais), chamadas direto pelo app:
 * - Banco Central (SGS): Selic, CDI e IPCA. Sem chave.
 * - brapi.dev: cotações da B3. Sem token só PETR4, VALE3, ITUB4 e MGLU3.
 * - AwesomeAPI: cotação de criptomoedas em reais. Sem chave.
 */

const TEMPO_LIMITE_MS = 10_000;

async function buscarJson<T>(url: string, origem: string): Promise<T> {
  const controle = new AbortController();
  const timer = setTimeout(() => controle.abort(), TEMPO_LIMITE_MS);
  try {
    const resposta = await fetch(url, { signal: controle.signal });
    const dados = await resposta.json().catch(() => null);
    if (!resposta.ok) {
      const motivo = dados?.message ?? `erro ${resposta.status}`;
      throw new Error(`${origem} indisponível: ${motivo}.`);
    }
    return dados as T;
  } catch (erro) {
    if (erro instanceof Error && erro.message.startsWith(origem)) throw erro;
    throw new Error(`Não foi possível consultar ${origem}. Verifique sua internet.`);
  } finally {
    clearTimeout(timer);
  }
}

// ── Banco Central ────────────────────────────────────────────────

type PontoSgs = { data: string; valor: string };

const SERIES = {
  selic: 432, // Meta Selic definida pelo Copom (% a.a.)
  cdi: 4389, // CDI anualizado base 252 (% a.a.)
  ipca12m: 13522, // IPCA acumulado em 12 meses (%)
} as const;

export type Indicador = { valor: number; data: string };
export type Indicadores = Record<keyof typeof SERIES, Indicador>;

async function ultimoValor(serie: number): Promise<Indicador> {
  const pontos = await buscarJson<PontoSgs[]>(
    `https://api.bcb.gov.br/dados/serie/bcdata.sgs.${serie}/dados/ultimos/1?formato=json`,
    'o Banco Central',
  );
  const ultimo = pontos.at(-1);
  if (!ultimo) throw new Error('O Banco Central não retornou dados.');
  return { valor: Number(ultimo.valor), data: ultimo.data };
}

export async function buscarIndicadores(): Promise<Indicadores> {
  const [selic, cdi, ipca12m] = await Promise.all([
    ultimoValor(SERIES.selic),
    ultimoValor(SERIES.cdi),
    ultimoValor(SERIES.ipca12m),
  ]);
  return { selic, cdi, ipca12m };
}

// ── Cotações ─────────────────────────────────────────────────────

export type Cotacao = {
  preco: number;
  variacaoDia: number; // em %
  atualizadoEm: string;
  fonte: string;
};

type RespostaBrapi = {
  results: { regularMarketPrice: number; regularMarketChangePercent: number; regularMarketTime: string }[];
};

type RespostaAwesome = Record<string, { bid: string; pctChange: string; create_date: string }>;

export async function buscarCotacao(ativo: Pick<Ativo, 'fonteCotacao' | 'codigoCotacao'>): Promise<Cotacao> {
  if (ativo.fonteCotacao === 'awesomeapi') {
    const dados = await buscarJson<RespostaAwesome>(
      `https://economia.awesomeapi.com.br/json/last/${ativo.codigoCotacao}`,
      'a AwesomeAPI',
    );
    const cotacao = dados[ativo.codigoCotacao.replace('-', '')];
    if (!cotacao) throw new Error('A AwesomeAPI não retornou esta moeda.');
    return {
      preco: Number(cotacao.bid),
      variacaoDia: Number(cotacao.pctChange),
      atualizadoEm: cotacao.create_date,
      fonte: 'AwesomeAPI',
    };
  }

  const token = BRAPI_TOKEN ? `?token=${BRAPI_TOKEN}` : '';
  const dados = await buscarJson<RespostaBrapi>(`https://brapi.dev/api/quote/${ativo.codigoCotacao}${token}`, 'a brapi.dev');
  const cotacao = dados.results?.[0];
  if (!cotacao) throw new Error('A brapi.dev não retornou este ativo.');
  return {
    preco: cotacao.regularMarketPrice,
    variacaoDia: cotacao.regularMarketChangePercent,
    atualizadoEm: cotacao.regularMarketTime,
    fonte: 'brapi.dev',
  };
}
