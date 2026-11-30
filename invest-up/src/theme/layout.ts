import { Platform, type ViewStyle } from 'react-native';

/** Ritmo de 8pt (DESIGN.md › spacing). */
export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 40,
  /** Margem lateral das telas no mobile. */
  margin: 16,
  gutter: 16,
} as const;

/** DESIGN.md › rounded. Cards usam `lg`, sub-painéis `md`, chips e botões `full`. */
export const radii = {
  sm: 8,
  md: 16,
  lg: 32,
  xl: 48,
  full: 9999,
} as const;

/** PRD §5.1: alvo de toque mínimo; DESIGN.md: botões com 52px de altura. */
export const sizes = {
  touchTarget: 48,
  buttonHeight: 52,
  inputHeight: 56,
  tabBarHeight: 64,
  headerHeight: 64,
  lessonNode: 72,
} as const;

const glow = (color: string, radius: number, opacity: number): ViewStyle =>
  Platform.select<ViewStyle>({
    ios: { shadowColor: color, shadowOpacity: opacity, shadowRadius: radius, shadowOffset: { width: 0, height: 0 } },
    android: { elevation: 0 },
    default: { boxShadow: `0 0 ${radius}px ${hexToRgba(color, opacity)}` },
  });

function hexToRgba(hex: string, alpha: number) {
  const n = parseInt(hex.replace('#', ''), 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
}

/** Brilhos e sombras (DESIGN.md › Elevation & Depth). */
export const shadows = {
  growthGlow: glow('#00F59B', 24, 0.35),
  xpGlow: glow('#8B5CF6', 16, 0.32),
  floating: Platform.select<ViewStyle>({
    ios: { shadowColor: '#000', shadowOpacity: 0.6, shadowRadius: 32, shadowOffset: { width: 0, height: 12 } },
    android: { elevation: 12 },
    default: { boxShadow: '0 12px 32px -4px rgba(0, 0, 0, 0.6)' },
  }),
  tabBar: Platform.select<ViewStyle>({
    ios: { shadowColor: '#000', shadowOpacity: 0.4, shadowRadius: 24, shadowOffset: { width: 0, height: -4 } },
    android: { elevation: 16 },
    default: { boxShadow: '0 -4px 24px rgba(0, 0, 0, 0.4)' },
  }),
} as const;
