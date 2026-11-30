import type { IconName } from '@/components/ui';
import type { Experiencia, NivelLicao, Objetivo, PerfilRisco, Risco, TipoAtivo } from '@/services/types';

/** Textos de exibição para os códigos que o backend usa. */

export const OBJETIVOS: { valor: Objetivo; rotulo: string; descricao: string; icone: IconName }[] = [
  { valor: 'liberdade', rotulo: 'Liberdade financeira', descricao: 'Viver de renda passiva no futuro', icone: 'beach-access' },
  { valor: 'imovel', rotulo: 'Primeiro imóvel', descricao: 'Juntar para a entrada da casa própria', icone: 'home-work' },
  { valor: 'inflacao', rotulo: 'Vencer a inflação', descricao: 'Proteger o dinheiro que já tenho', icone: 'shield' },
  { valor: 'tecnologia', rotulo: 'Tecnologia e cripto', descricao: 'Entender as novas classes de ativos', icone: 'memory' },
];

export const EXPERIENCIAS: { valor: Experiencia; rotulo: string; descricao: string }[] = [
  { valor: 'iniciante', rotulo: 'Do zero', descricao: 'Nunca investi' },
  { valor: 'curioso', rotulo: 'Curioso', descricao: 'Já li e testei um pouco' },
  { valor: 'praticante', rotulo: 'Praticante', descricao: 'Invisto de vez em quando' },
];

export const PERFIS_RISCO: { valor: PerfilRisco; rotulo: string; descricao: string }[] = [
  { valor: 'conservador', rotulo: 'Conservador', descricao: 'Prefiro segurança a retorno alto' },
  { valor: 'moderado', rotulo: 'Moderado', descricao: 'Aceito oscilações por mais retorno' },
  { valor: 'arrojado', rotulo: 'Arrojado', descricao: 'Topo quedas fortes no curto prazo' },
];

export const NIVEIS_LICAO: { valor: NivelLicao; rotulo: string }[] = [
  { valor: 'iniciante', rotulo: 'Iniciante' },
  { valor: 'intermediario', rotulo: 'Intermediário' },
  { valor: 'avancado', rotulo: 'Avançado' },
];

export const TIPOS_ATIVO: { valor: TipoAtivo; rotulo: string }[] = [
  { valor: 'acao', rotulo: 'Ações' },
  { valor: 'fii', rotulo: 'FIIs' },
  { valor: 'etf', rotulo: 'ETFs' },
  { valor: 'cripto', rotulo: 'Cripto' },
];

export const ROTULO_TIPO: Record<TipoAtivo, string> = { acao: 'Ação', fii: 'FII', etf: 'ETF', cripto: 'Cripto' };
export const ROTULO_RISCO: Record<Risco, string> = { baixo: 'Risco baixo', medio: 'Risco médio', alto: 'Risco alto' };

export const rotuloDe = <T extends string>(lista: { valor: T; rotulo: string }[], valor: T) =>
  lista.find((item) => item.valor === valor)?.rotulo ?? valor;
