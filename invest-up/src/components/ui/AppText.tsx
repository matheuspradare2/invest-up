import { Text, type TextProps } from 'react-native';

import { colors, tabularNums, typography, type ColorToken, type TypographyVariant } from '@/theme';

export type AppTextProps = TextProps & {
  variant?: TypographyVariant;
  color?: ColorToken;
  /** Algarismos tabulares (saldos, preços, XP). */
  tabular?: boolean;
  align?: 'left' | 'center' | 'right';
};

export function AppText({
  variant = 'bodyMd',
  color = 'text',
  tabular = false,
  align,
  style,
  ...rest
}: AppTextProps) {
  return (
    <Text
      style={[
        typography[variant],
        { color: colors[color] },
        tabular && tabularNums,
        align && { textAlign: align },
        style,
      ]}
      {...rest}
    />
  );
}
