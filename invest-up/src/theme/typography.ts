import type { TextStyle } from 'react-native';

/**
 * Famílias carregadas em src/app/_layout.tsx via @expo-google-fonts.
 * No Android cada peso é uma família própria, então o peso vai no nome
 * (não use fontWeight junto com estas famílias).
 */
export const fontFamilies = {
  display: {
    semibold: 'PlusJakartaSans_600SemiBold',
    bold: 'PlusJakartaSans_700Bold',
    extrabold: 'PlusJakartaSans_800ExtraBold',
  },
  body: {
    regular: 'Inter_400Regular',
    medium: 'Inter_500Medium',
    semibold: 'Inter_600SemiBold',
    bold: 'Inter_700Bold',
  },
} as const;

/** Converte o letter-spacing em `em` do DESIGN.md para pontos absolutos. */
const em = (value: number, fontSize: number) => value * fontSize;

const style = (
  fontFamily: string,
  fontSize: number,
  lineHeight: number,
  letterSpacingEm: number,
  extra: TextStyle = {},
): TextStyle => ({
  fontFamily,
  fontSize,
  lineHeight,
  letterSpacing: em(letterSpacingEm, fontSize),
  ...extra,
});

/** Escala tipográfica do Kinetic Obsidian (variantes mobile). */
export const typography = {
  displayHero: style(fontFamilies.display.extrabold, 36, 44, -0.025),
  headlineLg: style(fontFamilies.display.bold, 26, 34, -0.015),
  headlineMd: style(fontFamilies.display.bold, 22, 28, -0.01),
  titleLg: style(fontFamilies.display.semibold, 18, 24, 0),
  bodyLg: style(fontFamilies.body.regular, 16, 24, -0.005),
  bodyMd: style(fontFamilies.body.regular, 14, 20, 0),
  bodySm: style(fontFamilies.body.regular, 12, 16, 0.01),
  labelLg: style(fontFamilies.display.bold, 14, 18, 0.02),
  labelMd: style(fontFamilies.display.bold, 12, 16, 0.03),
  labelCaps: style(fontFamilies.display.extrabold, 11, 14, 0.08, { textTransform: 'uppercase' }),
} as const satisfies Record<string, TextStyle>;

export type TypographyVariant = keyof typeof typography;

/** Algarismos tabulares para saldos, preços e contadores de XP. */
export const tabularNums: TextStyle = { fontVariant: ['tabular-nums'] };
