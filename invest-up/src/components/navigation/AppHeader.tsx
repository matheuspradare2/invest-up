import { useNavigation } from '@react-navigation/native';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText, Avatar, GlassSurface, Logo, Pill } from '@/components/ui';
import { useUsuarioLogado } from '@/context/UsuarioContext';
import { sizes, spacing } from '@/theme';
import { formatarNumero } from '@/utils/formatar';

/** Altura total do header (conteúdo + área segura), para o padding das telas. */
export function useHeaderInset() {
  const { top } = useSafeAreaInsets();
  return sizes.headerHeight + top;
}

/** Header fixo das abas: marca, sequência de dias, XP e avatar (Stitch › header). */
export function AppHeader() {
  const { top } = useSafeAreaInsets();
  const navigation = useNavigation();
  const { usuario } = useUsuarioLogado();

  return (
    <GlassSurface style={[styles.container, { paddingTop: top }]}>
      <View style={styles.row}>
        <View style={styles.brand}>
          <Logo tamanho={32} />
          <AppText variant="labelLg">Invest Up</AppText>
        </View>

        <View style={styles.status}>
          <Pill emoji="🔥" label={`${usuario.estatisticas.sequenciaDias}d`} tone="neutral" />
          <Pill emoji="⚡" label={`${formatarNumero(usuario.xp)} XP`} tone="xp" glow />
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Abrir perfil"
            onPress={() => navigation.navigate('Abas', { screen: 'Perfil' })}
            style={styles.avatarHit}
          >
            <Avatar nome={usuario.nome} tamanho={32} />
          </Pressable>
        </View>
      </View>
    </GlassSurface>
  );
}

const styles = StyleSheet.create({
  container: { position: 'absolute', top: 0, left: 0, right: 0, zIndex: 10 },
  row: {
    height: sizes.headerHeight,
    paddingHorizontal: spacing.margin,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  brand: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  status: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  avatarHit: { minWidth: sizes.touchTarget - 4, minHeight: sizes.touchTarget - 4, alignItems: 'center', justifyContent: 'center' },
});
