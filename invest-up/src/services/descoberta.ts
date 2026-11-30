import * as Network from 'expo-network';
import { Platform } from 'react-native';

import { API_URL_PADRAO, obterApiUrl } from '@/config';

import { testarConexao } from './api';

const PORTA = 3333;
const LOTE = 64; // endereços testados ao mesmo tempo (4 lotes para cobrir a faixa inteira)
const TEMPO_LIMITE_MS = 1500;

export type ProgressoBusca = { testados: number; total: number };

/** Tenta um endereço e devolve-o se for o backend do Invest Up; senão, null. */
async function tentar(url: string, tempoLimiteMs = TEMPO_LIMITE_MS) {
  try {
    await testarConexao(url, tempoLimiteMs);
    return url;
  } catch {
    return null;
  }
}

/** IP do celular na rede local (ex.: "192.168.0.37") ou null quando não dá para saber. */
async function ipLocal() {
  if (Platform.OS === 'web') return null; // no navegador o expo-network devolve o IP público
  try {
    const ip = await Network.getIpAddressAsync();
    return /^\d+\.\d+\.\d+\.\d+$/.test(ip) && ip !== '0.0.0.0' ? ip : null;
  } catch {
    return null;
  }
}

/**
 * Procura o backend na rede local.
 * 1. Tenta o endereço salvo e o padrão do app.
 * 2. Pega o IP do celular e testa os 254 endereços da mesma faixa (x.y.z.1 a x.y.z.254) na porta 3333.
 * Devolve a URL do primeiro que responder ao /saude, ou null.
 */
export async function descobrirServidor(aoProgredir?: (p: ProgressoBusca) => void): Promise<string | null> {
  const conhecidos = [...new Set([obterApiUrl(), API_URL_PADRAO])];
  for (const url of conhecidos) {
    if (await tentar(url)) return url;
  }

  const ip = await ipLocal();
  if (!ip) return null;

  const base = ip.split('.').slice(0, 3).join('.');
  const candidatos = Array.from({ length: 254 }, (_, i) => `http://${base}.${i + 1}:${PORTA}/api`).filter(
    (url) => !conhecidos.includes(url),
  );

  let testados = 0;
  aoProgredir?.({ testados, total: candidatos.length });

  for (let i = 0; i < candidatos.length; i += LOTE) {
    const lote = candidatos.slice(i, i + LOTE);
    const resultados = await Promise.all(lote.map((url) => tentar(url)));
    testados += lote.length;
    aoProgredir?.({ testados, total: candidatos.length });
    const achado = resultados.find((r) => r !== null);
    if (achado) return achado;
  }
  return null;
}
