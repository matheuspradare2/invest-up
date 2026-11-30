import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { CompositeScreenProps, NavigatorScreenParams } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import type { TipoAtivo } from '@/services/types';

/** Abas principais (Bottom Tab Navigation). */
export type AbasParamList = {
  Inicio: undefined;
  Trilha: undefined;
  Simulador: undefined;
  Comunidade: undefined;
  Perfil: undefined;
};

/** Pilha raiz (Stack Navigation). Os parâmetros de cada tela ficam tipados aqui. */
export type RootStackParamList = {
  Onboarding: undefined;
  Entrar: undefined;
  Abas: NavigatorScreenParams<AbasParamList> | undefined;
  Licao: { licaoId: number; titulo: string };
  Ativos: { tipo?: TipoAtivo } | undefined;
  Ativo: { ticker: string };
  EditarPerfil: undefined;
  DesignSystem: undefined;
  Servidor: undefined;
};

export type StackScreenProps<T extends keyof RootStackParamList> = NativeStackScreenProps<RootStackParamList, T>;

export type AbaScreenProps<T extends keyof AbasParamList> = CompositeScreenProps<
  BottomTabScreenProps<AbasParamList, T>,
  NativeStackScreenProps<RootStackParamList>
>;

// Deixa o useNavigation() tipado em qualquer componente.
declare global {
  namespace ReactNavigation {
    // eslint-disable-next-line @typescript-eslint/no-empty-object-type
    interface RootParamList extends RootStackParamList {}
  }
}
