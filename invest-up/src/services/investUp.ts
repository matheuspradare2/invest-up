import { api, query } from './api';
import type {
  Ativo,
  DadosPosicao,
  DadosUsuario,
  Licao,
  LicaoCompleta,
  NivelLicao,
  Posicao,
  ResultadoQuiz,
  TipoAtivo,
  UsuarioDetalhado,
  UsuarioRanking,
} from './types';

/** Funções que falam com o backend próprio (ver docs/API.md). */

// Usuários
export const listarUsuarios = (busca = '') => api.get<UsuarioRanking[]>(`/usuarios${query({ busca })}`);
export const buscarUsuarioPorEmail = (email: string) => api.get<UsuarioRanking[]>(`/usuarios${query({ email })}`);
export const obterUsuario = (id: number) => api.get<UsuarioDetalhado>(`/usuarios/${id}`);
export const criarUsuario = (dados: DadosUsuario) => api.post<UsuarioDetalhado>('/usuarios', dados);
export const atualizarUsuario = (id: number, dados: DadosUsuario) => api.put<UsuarioDetalhado>(`/usuarios/${id}`, dados);
export const excluirUsuario = (id: number) => api.delete(`/usuarios/${id}`);

// Lições e progresso
export const listarLicoes = (filtros: { usuarioId?: number; nivel?: NivelLicao; busca?: string }) =>
  api.get<Licao[]>(`/licoes${query(filtros)}`);
export const obterLicao = (id: number, usuarioId?: number) =>
  api.get<LicaoCompleta>(`/licoes/${id}${query({ usuarioId })}`);
export const responderQuiz = (usuarioId: number, dados: { licaoId: number; resposta: number; tentativa: number }) =>
  api.post<ResultadoQuiz>(`/usuarios/${usuarioId}/progresso`, dados);
export const refazerLicao = (usuarioId: number, licaoId: number) =>
  api.delete(`/usuarios/${usuarioId}/progresso/${licaoId}`);

// Ativos e carteira simulada
export const listarAtivos = (filtros: { tipo?: TipoAtivo; busca?: string }) => api.get<Ativo[]>(`/ativos${query(filtros)}`);
export const obterAtivo = (ticker: string) => api.get<Ativo>(`/ativos/${encodeURIComponent(ticker)}`);
export const listarPosicoes = (usuarioId: number) => api.get<Posicao[]>(`/usuarios/${usuarioId}/posicoes`);
export const criarPosicao = (usuarioId: number, dados: DadosPosicao & { ticker: string }) =>
  api.post<Posicao>(`/usuarios/${usuarioId}/posicoes`, dados);
export const atualizarPosicao = (id: number, dados: Partial<DadosPosicao>) => api.patch<Posicao>(`/posicoes/${id}`, dados);
export const excluirPosicao = (id: number) => api.delete(`/posicoes/${id}`);
