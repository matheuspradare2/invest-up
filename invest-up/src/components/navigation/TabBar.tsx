import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText, GlassSurface, Icon } from '@/components/ui';
import { shadows, sizes, spacing } from '@/theme';

import { TABS } from './tabs';

/** Altura total da barra (conteúdo + área segura), para o padding das telas. */
export function useTabBarInset() {
  const { bottom } = useSafeAreaInsets();
  return sizes.tabBarHeight + bottom;
}

/** Barra inferior de vidro fosco do Stitch: ícone + rótulo, ativo em verde neon. */
export function TabBar({ state, navigation, insets }: BottomTabBarProps) {
  return (
    <GlassSurface style={[styles.container, shadows.tabBar, { paddingBottom: insets.bottom }]}>
      <View style={styles.row}>
        {state.routes.map((route, index) => {
          const tab = TABS.find((t) => t.name === route.name);
          if (!tab) return null;
          const focused = state.index === index;
          const color = focused ? 'tabActive' : 'tabInactive';

          const onPress = () => {
            const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
            if (!focused && !event.defaultPrevented) {
              navigation.navigate(route.name, route.params);
            }
          };

          return (
            <Pressable
              key={route.key}
              accessibilityRole="tab"
              accessibilityLabel={tab.title}
              accessibilityState={{ selected: focused }}
              onPress={onPress}
              onLongPress={() => navigation.emit({ type: 'tabLongPress', target: route.key })}
              style={({ pressed }) => [styles.item, pressed && styles.pressed]}
            >
              <Icon name={tab.icon} size={24} color={color} />
              <AppText variant="labelMd" color={color} numberOfLines={1}>
                {tab.title}
              </AppText>
            </Pressable>
          );
        })}
      </View>
    </GlassSurface>
  );
}

const styles = StyleSheet.create({
  container: { position: 'absolute', left: 0, right: 0, bottom: 0 },
  row: {
    height: sizes.tabBarHeight,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: spacing.xs,
    width: '100%',
    maxWidth: 448,
    alignSelf: 'center',
  },
  item: {
    minWidth: sizes.touchTarget,
    minHeight: sizes.touchTarget,
    paddingHorizontal: spacing.sm,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },
  pressed: { transform: [{ scale: 0.95 }] },
});
