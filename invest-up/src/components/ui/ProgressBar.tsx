import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, View } from 'react-native';

import { colors, palette, radii } from '@/theme';

type ProgressBarProps = {
  /** 0 a 1. */
  progress: number;
  tone?: 'positive' | 'xp';
  height?: number;
};

const gradients = {
  positive: [palette.primaryFixedDim, palette.primaryContainer],
  xp: [palette.secondaryContainer, colors.xp],
} as const;

export function ProgressBar({ progress, tone = 'positive', height = 10 }: ProgressBarProps) {
  const clamped = Math.min(Math.max(progress, 0), 1);
  return (
    <View
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 0, max: 100, now: Math.round(clamped * 100) }}
      style={[styles.track, { height }]}
    >
      <LinearGradient
        colors={gradients[tone]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={[styles.fill, { width: `${clamped * 100}%` }]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    width: '100%',
    backgroundColor: colors.cardSunken,
    borderRadius: radii.full,
    overflow: 'hidden',
    padding: 2,
  },
  fill: { height: '100%', borderRadius: radii.full },
});
