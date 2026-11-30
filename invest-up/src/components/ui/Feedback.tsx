import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { colors, spacing } from '@/theme';

import { AppText } from './AppText';
import { Button } from './Button';
import { Card } from './Card';
import { Icon, type IconName } from './Icon';

/** Indicador de carregamento padrão. */
export function LoadingState({ mensagem = 'Carregando…', compacto = false }: { mensagem?: string; compacto?: boolean }) {
  return (
    <View style={[styles.centro, compacto && styles.compacto]} accessibilityRole="progressbar" accessibilityLabel={mensagem}>
      <ActivityIndicator color={colors.positive} size={compacto ? 'small' : 'large'} />
      <AppText color="textMuted">{mensagem}</AppText>
    </View>
  );
}

/** Mensagem de erro clara com botão de tentar de novo (RF09). */
export function ErrorState({ mensagem, onTentarNovamente }: { mensagem: string; onTentarNovamente?: () => void }) {
  return (
    <Card tone="raised" style={styles.card} accessibilityRole="alert">
      <View style={styles.linha}>
        <Icon name="error-outline" size={22} color="negative" />
        <AppText variant="labelLg" style={styles.flex}>
          Não deu certo
        </AppText>
      </View>
      <AppText color="textMuted">{mensagem}</AppText>
      {onTentarNovamente && (
        <Button label="Tentar novamente" variant="ghost" icon="refresh" onPress={onTentarNovamente} />
      )}
    </Card>
  );
}

/** Lista vazia. */
export function EmptyState({ icone = 'inbox', titulo, mensagem }: { icone?: IconName; titulo: string; mensagem?: string }) {
  return (
    <View style={[styles.centro, styles.compacto]}>
      <Icon name={icone} size={40} color="textMuted" />
      <AppText variant="titleLg" align="center">
        {titulo}
      </AppText>
      {mensagem && (
        <AppText color="textMuted" align="center">
          {mensagem}
        </AppText>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  centro: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: spacing.sm, padding: spacing.lg },
  compacto: { flex: 0, paddingVertical: spacing.xl },
  card: { gap: spacing.sm },
  linha: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  flex: { flex: 1 },
});
