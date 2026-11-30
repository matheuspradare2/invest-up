import { Pressable, ScrollView, StyleSheet } from 'react-native';

import { colors, radii, sizes, spacing } from '@/theme';

import { AppText } from './AppText';

type FilterChipsProps<T extends string> = {
  opcoes: { valor: T; rotulo: string }[];
  /** `undefined` = "Todos". */
  selecionado: T | undefined;
  onChange: (valor: T | undefined) => void;
  rotuloTodos?: string;
};

/** Pílulas de filtro roláveis na horizontal (RF05). */
export function FilterChips<T extends string>({ opcoes, selecionado, onChange, rotuloTodos = 'Todos' }: FilterChipsProps<T>) {
  const itens: { valor: T | undefined; rotulo: string }[] = [{ valor: undefined, rotulo: rotuloTodos }, ...opcoes];

  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.lista}>
      {itens.map((item) => {
        const ativo = item.valor === selecionado;
        return (
          <Pressable
            key={item.rotulo}
            accessibilityRole="button"
            accessibilityState={{ selected: ativo }}
            onPress={() => onChange(item.valor)}
            style={[styles.chip, ativo && styles.chipAtivo]}
          >
            <AppText variant="labelMd" color={ativo ? 'textOnPrimary' : 'text'}>
              {item.rotulo}
            </AppText>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  lista: { gap: spacing.sm, paddingVertical: 2 },
  chip: {
    minHeight: 40,
    minWidth: sizes.touchTarget,
    paddingHorizontal: spacing.md,
    borderRadius: radii.full,
    backgroundColor: colors.cardRaised,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipAtivo: { backgroundColor: colors.positive },
});
