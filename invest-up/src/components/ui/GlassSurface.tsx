import { BlurView } from 'expo-blur';
import { Platform, StyleSheet, View, type ViewProps } from 'react-native';

import { colors } from '@/theme';

/**
 * Superfície "Tier 3" do DESIGN.md: vidro fosco para header e barra de abas.
 * No Android o blur exige configuração extra (blurTarget), então usamos
 * só o preenchimento translúcido, que já fica fiel ao Stitch.
 */
export function GlassSurface({ style, children, ...rest }: ViewProps) {
  if (Platform.OS === 'android') {
    return (
      <View style={[styles.fallback, style]} {...rest}>
        {children}
      </View>
    );
  }
  return (
    <BlurView intensity={40} tint="dark" style={[styles.tint, style]} {...rest}>
      {children}
    </BlurView>
  );
}

const styles = StyleSheet.create({
  fallback: { backgroundColor: 'rgba(10, 14, 22, 0.96)' },
  tint: { backgroundColor: colors.tabBar },
});
