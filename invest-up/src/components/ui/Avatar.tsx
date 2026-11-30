import { StyleSheet, View } from 'react-native';

import { colors, radii } from '@/theme';
import { iniciais } from '@/utils/formatar';

import { AppText } from './AppText';

/** Círculo com as iniciais do nome (sem fotos no backend). */
export function Avatar({ nome, tamanho = 40, destaque = false }: { nome: string; tamanho?: number; destaque?: boolean }) {
  return (
    <View
      style={[
        styles.base,
        { width: tamanho, height: tamanho },
        destaque && { borderColor: colors.positive, backgroundColor: colors.xpContainer },
      ]}
    >
      <AppText variant={tamanho >= 64 ? 'headlineMd' : 'labelLg'}>{iniciais(nome)}</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: radii.full,
    borderWidth: 2,
    borderColor: 'rgba(0, 245, 155, 0.4)',
    backgroundColor: colors.cardRaised,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
