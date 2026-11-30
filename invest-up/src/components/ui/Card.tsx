import { StyleSheet, View, type ViewProps } from 'react-native';

import { colors, radii, shadows, spacing } from '@/theme';

type CardTone = 'default' | 'raised' | 'sunken';

export type CardProps = ViewProps & {
  tone?: CardTone;
  padding?: keyof typeof spacing;
};

const backgrounds: Record<CardTone, string> = {
  default: colors.card,
  raised: colors.cardRaised,
  sunken: colors.cardSunken,
};

/** Container de 32px de raio (DESIGN.md › Card Containers). */
export function Card({ tone = 'default', padding = 'md', style, ...rest }: CardProps) {
  return (
    <View
      style={[
        styles.base,
        { backgroundColor: backgrounds[tone], padding: spacing[padding] },
        tone === 'raised' && shadows.floating,
        style,
      ]}
      {...rest}
    />
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: radii.lg,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    overflow: 'hidden',
  },
});
