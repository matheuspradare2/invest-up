/**
 * Kinetic Obsidian — paleta de cores.
 * Fonte: docs/referencia-stitch/.../kinetic_obsidian/DESIGN.md (tokens usados no HTML do Stitch)
 * e PRD §5.1 (acentos de marca).
 */
export const palette = {
  // Superfícies (do mais escuro ao mais claro)
  surfaceContainerLowest: '#0a0e16',
  surface: '#0f131c',
  surfaceContainerLow: '#181c24',
  surfaceContainer: '#1c2028',
  surfaceContainerHigh: '#262a33',
  surfaceContainerHighest: '#31353e',
  surfaceBright: '#353942',

  // Texto e contornos
  onSurface: '#dfe2ee',
  onSurfaceVariant: '#b9cbbd',
  outline: '#849588',
  outlineVariant: '#3b4a3f',

  // Primária — verde de crescimento (portfólio, CTAs, conquistas)
  primary: '#cdffdc',
  primaryContainer: '#00f59b',
  onPrimaryContainer: '#006b41',
  primaryFixed: '#53ffab',
  primaryFixedDim: '#00e38f',

  // Secundária — violeta de XP (níveis, streaks, gamificação)
  secondary: '#d0bcff',
  secondaryContainer: '#571bc1',
  onSecondaryContainer: '#c4abff',
  secondaryFixed: '#e9ddff',

  // Terciária — ciano de dados (gráficos, simulações)
  tertiary: '#dff7ff',
  tertiaryFixed: '#acedff',
  tertiaryFixedDim: '#4cd7f6',

  // Erro
  error: '#ffb4ab',
  errorContainer: '#93000a',
  onErrorContainer: '#ffdad6',
} as const;

/** Acentos de marca citados no PRD / DESIGN.md. */
export const brand = {
  growth: '#00F59B',
  xp: '#8B5CF6',
  data: '#06B6D4',
  coral: '#FF4757',
  amber: '#F59E0B',
  obsidian: '#0B0F17',
} as const;

/** Cores semânticas: é isto que os componentes devem consumir. */
export const colors = {
  background: palette.surface,
  backgroundDeep: palette.surfaceContainerLowest,

  card: palette.surfaceContainer,
  cardRaised: palette.surfaceContainerHigh,
  cardSunken: palette.surfaceContainerLowest,
  track: palette.surfaceContainerHighest,

  text: palette.onSurface,
  textMuted: palette.onSurfaceVariant,
  textOnPrimary: palette.onPrimaryContainer,
  textOnXp: palette.onSecondaryContainer,

  border: 'rgba(255, 255, 255, 0.08)',
  borderStrong: 'rgba(255, 255, 255, 0.15)',
  highlight: 'rgba(255, 255, 255, 0.2)',

  positive: palette.primaryContainer,
  positiveSoft: 'rgba(0, 245, 155, 0.15)',
  positiveText: palette.primaryFixed,

  xp: brand.xp,
  xpContainer: palette.secondaryContainer,
  xpSoft: 'rgba(139, 92, 246, 0.15)',
  xpBorder: 'rgba(139, 92, 246, 0.4)',
  xpText: palette.secondaryFixed,
  xpIcon: palette.secondary,

  data: palette.tertiaryFixedDim,
  dataText: palette.tertiaryFixed,

  negative: brand.coral,
  warning: brand.amber,

  tabBar: 'rgba(10, 14, 22, 0.85)',
  tabActive: palette.primaryContainer,
  tabInactive: palette.onSurfaceVariant,
} as const;

export type ColorToken = keyof typeof colors;
