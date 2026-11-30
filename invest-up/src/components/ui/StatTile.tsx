import { StyleSheet, View } from 'react-native';

import { spacing, type ColorToken } from '@/theme';

import { AppText } from './AppText';
import { Card } from './Card';
import { Icon, type IconName } from './Icon';

type StatTileProps = {
  icone: IconName;
  corIcone?: ColorToken;
  rotulo: string;
  valor: string;
  corValor?: ColorToken;
  legenda?: string;
};

/** Quadrante de métrica (grade "Snapshot" da Home e estatísticas do Perfil). */
export function StatTile({ icone, corIcone = 'positive', rotulo, valor, corValor = 'text', legenda }: StatTileProps) {
  return (
    <Card tone="raised" style={styles.card}>
      <Icon name={icone} size={20} color={corIcone} />
      <View style={styles.textos}>
        <AppText variant="bodySm" color="textMuted" numberOfLines={1}>
          {rotulo}
        </AppText>
        <AppText variant="headlineMd" color={corValor} tabular numberOfLines={1} adjustsFontSizeToFit>
          {valor}
        </AppText>
        {legenda && (
          <AppText variant="bodySm" color="textMuted" numberOfLines={1}>
            {legenda}
          </AppText>
        )}
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { flexBasis: '47%', flexGrow: 1, gap: spacing.sm },
  textos: { gap: 2 },
});
