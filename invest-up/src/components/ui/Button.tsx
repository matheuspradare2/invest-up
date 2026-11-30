import { Pressable, StyleSheet, View, type PressableProps } from 'react-native';

import { colors, radii, shadows, sizes, spacing, type ColorToken } from '@/theme';

import { AppText } from './AppText';
import { Icon, type IconName } from './Icon';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';

export type ButtonProps = Omit<PressableProps, 'children'> & {
  label: string;
  variant?: ButtonVariant;
  icon?: IconName;
  fullWidth?: boolean;
};

const variants: Record<ButtonVariant, { background: string; text: ColorToken; border?: string }> = {
  primary: { background: colors.positive, text: 'textOnPrimary' },
  secondary: { background: colors.xp, text: 'text' },
  ghost: { background: 'transparent', text: 'text', border: colors.borderStrong },
};

/** Botão em pílula (DESIGN.md › Buttons): 52px de altura, encolhe a 98% ao toque. */
export function Button({ label, variant = 'primary', icon, fullWidth = false, disabled, style, ...rest }: ButtonProps) {
  const v = variants[variant];
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      style={(state) => [
        styles.base,
        { backgroundColor: v.background },
        v.border && { borderWidth: 1.5, borderColor: v.border },
        variant === 'primary' && shadows.growthGlow,
        fullWidth && styles.fullWidth,
        state.pressed && styles.pressed,
        disabled && styles.disabled,
        typeof style === 'function' ? style(state) : style,
      ]}
      {...rest}
    >
      <View style={styles.content}>
        <AppText variant="labelLg" color={v.text}>
          {label}
        </AppText>
        {icon && <Icon name={icon} size={20} color={v.text} />}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: sizes.buttonHeight,
    paddingHorizontal: spacing.lg,
    borderRadius: radii.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  fullWidth: { alignSelf: 'stretch' },
  pressed: { transform: [{ scale: 0.98 }] },
  disabled: { opacity: 0.4 },
});
