import { StyleSheet, View, type ViewProps } from 'react-native';

import { colors, radii, shadows, spacing, type ColorToken } from '@/theme';

import { AppText } from './AppText';
import { Icon, type IconName } from './Icon';

type PillTone = 'xp' | 'xpSolid' | 'positive' | 'positiveSolid' | 'neutral' | 'sunken';

export type PillProps = ViewProps & {
  label: string;
  tone?: PillTone;
  /** Emoji à esquerda (🔥, ⚡), como no Stitch. */
  emoji?: string;
  icon?: IconName;
  caps?: boolean;
  glow?: boolean;
};

const tones: Record<PillTone, { background: string; text: ColorToken; border?: string }> = {
  xp: { background: colors.xpSoft, text: 'xpText', border: colors.xpBorder },
  xpSolid: { background: colors.xpContainer, text: 'textOnXp' },
  positive: { background: colors.positiveSoft, text: 'positiveText' },
  positiveSolid: { background: colors.positive, text: 'textOnPrimary' },
  neutral: { background: colors.cardRaised, text: 'text' },
  sunken: { background: colors.cardSunken, text: 'text' },
};

/** Chips, badges de nível e contadores de XP/streak (DESIGN.md › Chips & XP Pills). */
export function Pill({ label, tone = 'neutral', emoji, icon, caps = false, glow = false, style, ...rest }: PillProps) {
  const t = tones[tone];
  return (
    <View
      style={[
        styles.base,
        { backgroundColor: t.background },
        t.border && { borderWidth: 1, borderColor: t.border },
        glow && (tone.startsWith('xp') ? shadows.xpGlow : shadows.growthGlow),
        style,
      ]}
      {...rest}
    >
      {emoji && <AppText variant="labelMd">{emoji}</AppText>}
      {icon && <Icon name={icon} size={14} color={t.text} />}
      <AppText variant={caps ? 'labelCaps' : 'labelMd'} color={t.text} tabular>
        {label}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: spacing.xs,
    paddingHorizontal: 10,
    paddingVertical: spacing.xs,
    borderRadius: radii.full,
  },
});
