import AsyncStorage from '@react-native-async-storage/async-storage';
import Constants from 'expo-constants';
import { Platform } from 'react-native';

const CHAVE_SERVIDOR = 'investup:servidor';
const PORTA_PADRAO = 3333;

/**
 * Endereço do backend usado quando o usuário não configurou outro no app.
 * - No APK, vem do EXPO_PUBLIC_API_URL definido no eas.json (fica gravado no build).
 * - No Expo Go, usamos o IP do computador que roda o Metro (o backend precisa estar na mesma máquina).
 */
function urlPadrao() {
  const host = Constants.expoConfig?.hostUri?.split(':')[0];
  if (Platform.OS !== 'web' && host) return `http://${host}:${PORTA_PADRAO}/api`;
  return `http://localhost:${PORTA_PADRAO}/api`;
}

export const API_URL_PADRAO = process.env.EXPO_PUBLIC_API_URL || urlPadrao();

let apiUrl = API_URL_PADRAO;

/** Endereço atual do backend (padrão ou o salvo na tela "Servidor"). */
export const obterApiUrl = () => apiUrl;

/**
 * Completa o que a pessoa digitou: "192.168.0.10" → "http://192.168.0.10:3333/api".
 * Aceita também um endereço completo, com https e caminho.
 */
export function normalizarApiUrl(texto: string) {
  let url = texto.trim().replace(/\/+$/, '');
  if (!/^https?:\/\//i.test(url)) url = `http://${url}`;
  const partes = url.match(/^(https?:\/\/)([^/]+)(.*)$/i);
  if (!partes) return url;
  const [, protocolo, hostOriginal, caminhoOriginal] = partes;
  const host = !hostOriginal.includes(':') && protocolo.toLowerCase() === 'http://' ? `${hostOriginal}:${PORTA_PADRAO}` : hostOriginal;
  const caminho = caminhoOriginal.endsWith('/api') ? caminhoOriginal : `${caminhoOriginal}/api`;
  return `${protocolo}${host}${caminho}`;
}

/** Lê o endereço salvo no aparelho (chamado ao abrir o app). */
export async function carregarApiUrl() {
  try {
    const salvo = await AsyncStorage.getItem(CHAVE_SERVIDOR);
    if (salvo) apiUrl = salvo;
  } catch {
    // Sem acesso ao armazenamento: segue com o padrão
  }
  return apiUrl;
}

export async function salvarApiUrl(url: string) {
  await AsyncStorage.setItem(CHAVE_SERVIDOR, url);
  apiUrl = url;
}

export async function restaurarApiUrlPadrao() {
  await AsyncStorage.removeItem(CHAVE_SERVIDOR);
  apiUrl = API_URL_PADRAO;
}

/** Token gratuito da brapi.dev: sem ele só PETR4, VALE3, ITUB4 e MGLU3 têm cotação. */
export const BRAPI_TOKEN = process.env.EXPO_PUBLIC_BRAPI_TOKEN ?? '';

/** Chave de acesso do backend (cabeçalho X-Api-Key). Só é preciso quando o servidor define API_KEY. */
export const API_KEY = process.env.EXPO_PUBLIC_API_KEY ?? '';
