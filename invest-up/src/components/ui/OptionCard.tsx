import { Pressable, StyleSheet, View } from 'react-native';

import { colors, radii, sizes, spacing } from '@/theme';

import { AppText } from './AppText';
import { Icon, type IconName } from './Icon';

type OptionCardProps = {
  rotulo: string;
  descricao?: string;
  icone?: IconName;
  selecionado: boolean;
  onPress: () => void;
  /** Destaque de correção no quiz. */
  estado?: 'normal' | 'certo' | 'errado';
};

/** Cartão de escolha única (onboarding, perfil, quiz). */
export function OptionCard({ rotulo, descricao, icone, selecionado, onPress, estado = 'normal' }: OptionCardProps) {
  const corDestaque = estado === 'certo' ? colors.positive : estado === 'errado' ? colors.negative : colors.positive;
  const destacado = selecionado || estado !== 'normal';

  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityLabel={descricao ? `${rotulo}. ${descricao}` : rotulo}
      accessibilityState={{ checked: selecionado }}
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        destacado && { borderColor: corDestaque, backgroundColor: colors.cardRaised },
        pressed && styles.pressed,
      ]}
    >
      {icone && (
        <View style={styles.icone}>
          <Icon name={icone} size={22} color={selecionado ? 'positive' : 'textMuted'} />
        </View>
      )}
      <View style={styles.textos}>
        <AppText variant="labelLg">{rotulo}</AppText>
        {descricao && (
          <AppText variant="bodySm" color="textMuted">
            {descricao}
          </AppText>
        )}
      </View>
      <View style={[styles.radio, destacado && { borderColor: corDestaque, backgroundColor: corDestaque }]}>
        {destacado && (
          <Icon name={estado === 'errado' ? 'close' : 'check'} size={16} color="backgroundDeep" />
        )}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    minHeight: sizes.touchTarget + 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.md,
    borderRadius: radii.md,
    borderWidth: 1.5,
    borderColor: colors.cardRaised,
    backgroundColor: colors.card,
  },
  pressed: { transform: [{ scale: 0.99 }] },
  icone: {
    width: 40,
    height: 40,
    borderRadius: radii.full,
    backgroundColor: colors.cardSunken,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textos: { flex: 1, gap: 2 },
  radio: {
    width: 24,
    height: 24,
    borderRadius: radii.full,
    borderWidth: 1.5,
    borderColor: colors.borderStrong,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
