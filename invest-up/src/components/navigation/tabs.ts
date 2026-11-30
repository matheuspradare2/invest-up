import type { IconName } from '@/components/ui';
import type { AbasParamList } from '@/navigation/types';

/** As 5 abas do Stitch, na ordem da barra inferior. */
export const TABS = [
  { name: 'Inicio', title: 'Início', icon: 'home' },
  { name: 'Trilha', title: 'Trilha', icon: 'school' },
  { name: 'Simulador', title: 'Simulador', icon: 'candlestick-chart' },
  { name: 'Comunidade', title: 'Ranking', icon: 'military-tech' },
  { name: 'Perfil', title: 'Perfil', icon: 'person' },
] as const satisfies readonly { name: keyof AbasParamList; title: string; icon: IconName }[];
