import type { ReactNode } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Disclaimer } from '@/components/ui';
import { colors, spacing } from '@/theme';

type StackScreenProps = {
  children: ReactNode;
  disclaimer?: boolean;
};

/** Conteúdo rolável das telas da pilha (com header nativo). Sobe com o teclado nos formulários. */
export function StackScreen({ children, disclaimer = false }: StackScreenProps) {
  const { bottom } = useSafeAreaInsets();

  return (
    <KeyboardAvoidingView style={styles.root} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView
        style={styles.root}
        contentContainerStyle={[styles.conteudo, { paddingBottom: bottom + spacing.xl }]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {children}
        {disclaimer && <Disclaimer />}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  conteudo: { padding: spacing.margin, gap: spacing.md },
});
