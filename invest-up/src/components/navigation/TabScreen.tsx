import type { ReactNode } from 'react';
import { RefreshControl, ScrollView, StyleSheet, View, type ViewStyle } from 'react-native';

import { Disclaimer } from '@/components/ui';
import { colors, spacing } from '@/theme';

import { AppHeader, useHeaderInset } from './AppHeader';
import { useTabBarInset } from './TabBar';

/** Espaçamento do conteúdo das abas (abaixo do header e acima da barra). Use em FlatLists. */
export function useConteudoAba(): ViewStyle {
  const headerInset = useHeaderInset();
  const tabBarInset = useTabBarInset();
  return {
    paddingTop: headerInset + spacing.sm,
    paddingBottom: tabBarInset + spacing.lg,
    paddingHorizontal: spacing.margin,
    gap: spacing.md,
  };
}

type TabScreenProps = {
  children: ReactNode;
  /** PRD §5.2: obrigatório nas telas analíticas e do simulador. */
  disclaimer?: boolean;
  /** `false` quando a tela usa a própria FlatList (com `useConteudoAba`). */
  rolagem?: boolean;
  atualizando?: boolean;
  onAtualizar?: () => void;
};

/** Esqueleto das telas com abas: header fixo, conteúdo rolável sob o vidro, rodapé legal. */
export function TabScreen({ children, disclaimer = false, rolagem = true, atualizando = false, onAtualizar }: TabScreenProps) {
  const conteudo = useConteudoAba();

  return (
    <View style={styles.root}>
      {rolagem ? (
        <ScrollView
          style={styles.root}
          contentContainerStyle={conteudo}
          showsVerticalScrollIndicator={false}
          refreshControl={
            onAtualizar && (
              <RefreshControl
                refreshing={atualizando}
                onRefresh={onAtualizar}
                tintColor={colors.positive}
                progressViewOffset={conteudo.paddingTop as number}
              />
            )
          }
        >
          {children}
          {disclaimer && <Disclaimer />}
        </ScrollView>
      ) : (
        children
      )}
      <AppHeader />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
});
