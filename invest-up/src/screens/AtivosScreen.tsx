import { useState } from 'react';
import { FlatList, Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText, EmptyState, ErrorState, FilterChips, Icon, LoadingState, Pill, TextField } from '@/components/ui';
import { useDebounce, useRequisicao } from '@/hooks/useRequisicao';
import type { StackScreenProps } from '@/navigation/types';
import { listarAtivos } from '@/services/investUp';
import type { Ativo, TipoAtivo } from '@/services/types';
import { colors, radii, spacing } from '@/theme';
import { ROTULO_RISCO, ROTULO_TIPO, TIPOS_ATIVO } from '@/utils/rotulos';

/** Tela 6 — Catálogo de ativos com busca e filtro por tipo (RF02, RF05). */
export function AtivosScreen({ route, navigation }: StackScreenProps<'Ativos'>) {
  const insets = useSafeAreaInsets();
  const [tipo, setTipo] = useState<TipoAtivo | undefined>(route.params?.tipo);
  const [busca, setBusca] = useState('');
  const buscaAtrasada = useDebounce(busca);

  const { dados, carregando, erro, recarregar } = useRequisicao(
    () => listarAtivos({ tipo, busca: buscaAtrasada }),
    [tipo, buscaAtrasada],
  );

  return (
    <FlatList
      style={styles.root}
      data={erro ? [] : (dados ?? [])}
      keyExtractor={(a) => a.ticker}
      contentContainerStyle={[styles.conteudo, { paddingBottom: insets.bottom + spacing.xl }]}
      keyboardShouldPersistTaps="handled"
      ListHeaderComponent={
        <View style={styles.cabecalho}>
          <TextField
            placeholder="Buscar por código ou nome (ex.: PETR4)"
            value={busca}
            onChangeText={setBusca}
            icone="search"
            autoCapitalize="characters"
            accessibilityLabel="Buscar ativo"
          />
          <FilterChips opcoes={TIPOS_ATIVO} selecionado={tipo} onChange={setTipo} />
        </View>
      }
      ListEmptyComponent={
        erro ? (
          <ErrorState mensagem={erro} onTentarNovamente={recarregar} />
        ) : carregando ? (
          <LoadingState compacto mensagem="Carregando ativos…" />
        ) : (
          <EmptyState icone="search-off" titulo="Nenhum ativo encontrado" mensagem="Tente outro código ou tipo." />
        )
      }
      renderItem={({ item }) => <ItemAtivo ativo={item} onPress={() => navigation.navigate('Ativo', { ticker: item.ticker })} />}
    />
  );
}

function ItemAtivo({ ativo, onPress }: { ativo: Ativo; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${ativo.ticker}, ${ativo.nome}`}
      onPress={onPress}
      style={({ pressed }) => [styles.item, pressed && styles.pressed]}
    >
      <View style={styles.flex}>
        <View style={styles.linha}>
          <AppText variant="labelLg">{ativo.ticker}</AppText>
          <Pill label={ROTULO_TIPO[ativo.tipo]} tone="sunken" caps />
        </View>
        <AppText color="textMuted" numberOfLines={1}>
          {ativo.nome}
        </AppText>
        <AppText variant="bodySm" color={ativo.risco === 'alto' ? 'warning' : 'textMuted'}>
          {ROTULO_RISCO[ativo.risco]}
        </AppText>
      </View>
      <Icon name="chevron-right" size={22} color="textMuted" />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  conteudo: { padding: spacing.margin, gap: spacing.sm },
  cabecalho: { gap: spacing.md, marginBottom: spacing.sm },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.md,
    borderRadius: radii.md,
    backgroundColor: colors.card,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
  },
  pressed: { transform: [{ scale: 0.99 }] },
  flex: { flex: 1, gap: 2 },
  linha: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
});
