import { StyleSheet } from 'react-native';

import { spacing } from '@/theme';

import { AppText } from './AppText';

/** Aviso obrigatório nas telas analíticas e do simulador (PRD §5.2). */
export const DISCLAIMER_TEXT =
  'Simulação educacional. Não é recomendação de investimento. Rentabilidade passada não garante resultados futuros.';

export function Disclaimer() {
  return (
    <AppText variant="bodySm" color="textMuted" align="center" style={styles.text}>
      {DISCLAIMER_TEXT}
    </AppText>
  );
}

const styles = StyleSheet.create({
  text: { opacity: 0.6, marginTop: spacing.lg, paddingHorizontal: spacing.md },
});
