export type Objetivo = 'liberdade' | 'imovel' | 'inflacao' | 'tecnologia';
export type PerfilRisco = 'conservador' | 'moderado' | 'arrojado';
export type Experiencia = 'iniciante' | 'curioso' | 'praticante';
export type NivelLicao = 'iniciante' | 'intermediario' | 'avancado';
export type TipoAtivo = 'acao' | 'fii' | 'etf' | 'cripto';
export type Risco = 'baixo' | 'medio' | 'alto';

/** Campos editáveis do usuário (cadastro e edição). */
export type DadosUsuario = {
  nome: string;
  email: string;
  objetivo: Objetivo;
  perfilRisco: PerfilRisco;
  experiencia: Experiencia;
};

export type Usuario = DadosUsuario & {
  id: number;
  xp: number;
  criadoEm: string;
  atualizadoEm: string;
};

export type UsuarioRanking = Usuario & { ranking: number; licoesConcluidas: number };

export type Estatisticas = {
  licoesConcluidas: number;
  totalLicoes: number;
  estrelas: number;
  posicoes: number;
  valorInvestido: number;
  ranking: number;
  sequenciaDias: number;
};

export type UsuarioDetalhado = Usuario & { estatisticas: Estatisticas };

export type Licao = {
  id: number;
  ordem: number;
  titulo: string;
  nivel: NivelLicao;
  resumo: string;
  duracaoMin: number;
  xp: number;
  concluida: boolean;
  estrelas: number;
};

export type LicaoCompleta = Licao & {
  conteudo: string;
  analogia: string;
  pergunta: string;
  opcoes: string[];
};

export type ResultadoQuiz = {
  correta: boolean;
  estrelas: number;
  xpGanho: number;
  xpTotal?: number;
};

export type Ativo = {
  id: number;
  ticker: string;
  nome: string;
  tipo: TipoAtivo;
  risco: Risco;
  descricao: string;
  fonteCotacao: 'brapi' | 'awesomeapi';
  codigoCotacao: string;
};

export type Posicao = {
  id: number;
  usuarioId: number;
  quantidade: number;
  precoMedio: number;
  valorInvestido: number;
  criadoEm: string;
  atualizadoEm: string;
  ativo: Ativo;
};

export type DadosPosicao = { quantidade: number; precoMedio: number };
