import { useState } from 'react';
import { FlatList, Pressable, StyleSheet, View } from 'react-native';

import { TabScreen, useConteudoAba } from '@/components/navigation/TabScreen';
import { AppText, EmptyState, ErrorState, FilterChips, Icon, LoadingState, Pill, TextField } from '@/components/ui';
import { useUsuarioLogado } from '@/context/UsuarioContext';
import { useDebounce, useRequisicao } from '@/hooks/useRequisicao';
import type { AbaScreenProps } from '@/navigation/types';
import { listarLicoes } from '@/services/investUp';
import type { Licao, NivelLicao } from '@/services/types';
import { colors, radii, shadows, sizes, spacing } from '@/theme';
import { NIVEIS_LICAO, rotuloDe } from '@/utils/rotulos';

/** Tela 3 — Trilha de aprendizado (PRD §4.3): FlatList com busca e filtro por nível (RF02, RF05). */
export function TrilhaScreen({ navigation }: AbaScreenProps<'Trilha'>) {
  const { usuario } = useUsuarioLogado();
  const conteudo = useConteudoAba();
  const [nivel, setNivel] = useState<NivelLicao | undefined>();
  const [busca, setBusca] = useState('');
  const buscaAtrasada = useDebounce(busca);

  const { dados, carregando, erro, recarregar } = useRequisicao(
    () => listarLicoes({ usuarioId: usuario.id, nivel, busca: buscaAtrasada }),
    [usuario.id, nivel, buscaAtrasada],
  );

  const proximaId = dados?.find((l) => !l.concluida)?.id;

  return (
    <TabScreen rolagem={false}>
      <FlatList
        data={erro ? [] : (dados ?? [])}
        keyExtractor={(licao) => String(licao.id)}
        contentContainerStyle={conteudo}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        onRefresh={recarregar}
        refreshing={carregando && dados !== null}
        ListHeaderComponent={
          <View style={styles.cabecalho}>
            <AppText variant="headlineLg" accessibilityRole="header">
              Trilha de aprendizado
            </AppText>
            <AppText color="textMuted">
              {usuario.estatisticas.licoesConcluidas} de {usuario.estatisticas.totalLicoes} lições concluídas. Cada lição
              leva poucos minutos e termina com um quiz.
            </AppText>
            <TextField
              placeholder="Buscar lição (ex.: FII, inflação)"
              value={busca}
              onChangeText={setBusca}
              icone="search"
              returnKeyType="search"
              accessibilityLabel="Buscar lição"
            />
            <FilterChips opcoes={NIVEIS_LICAO} selecionado={nivel} onChange={setNivel} rotuloTodos="Todos os níveis" />
          </View>
        }
        ListEmptyComponent={
          erro ? (
            <ErrorState mensagem={erro} onTentarNovamente={recarregar} />
          ) : carregando ? (
            <LoadingState compacto mensagem="Carregando lições…" />
          ) : (
            <EmptyState icone="search-off" titulo="Nenhuma lição encontrada" mensagem="Tente outro termo ou nível." />
          )
        }
        renderItem={({ item }) => (
          <ItemLicao
            licao={item}
            proxima={item.id === proximaId}
            onPress={() => navigation.navigate('Licao', { licaoId: item.id, titulo: item.titulo })}
          />
        )}
      />
    </TabScreen>
  );
}

function ItemLicao({ licao, proxima, onPress }: { licao: Licao; proxima: boolean; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Lição ${licao.ordem}: ${licao.titulo}${licao.concluida ? ', concluída' : ''}`}
      onPress={onPress}
      style={({ pressed }) => [styles.item, proxima && styles.itemProximo, pressed && styles.pressed]}
    >
      <View
        style={[
          styles.no,
          licao.concluida && styles.noConcluido,
          proxima && [styles.noProximo, shadows.growthGlow],
        ]}
      >
        {licao.concluida ? (
          <Icon name="check" size={28} color="backgroundDeep" />
        ) : (
          <AppText variant="headlineMd" color={proxima ? 'textOnPrimary' : 'textMuted'}>
            {licao.ordem}
          </AppText>
        )}
      </View>
      <View style={styles.textos}>
        <View style={styles.linha}>
          <AppText variant="labelCaps" color="textMuted">
            {rotuloDe(NIVEIS_LICAO, licao.nivel)} • {licao.duracaoMin} min
          </AppText>
          {proxima && <Pill label="A seguir" tone="positiveSolid" caps />}
        </View>
        <AppText variant="titleLg">{licao.titulo}</AppText>
        <AppText variant="bodySm" color="textMuted" numberOfLines={2}>
          {licao.resumo}
        </AppText>
        <View style={styles.linha}>
          {licao.concluida ? (
            <AppText variant="labelMd" color="warning">
              {'★'.repeat(licao.estrelas)}
              <AppText variant="labelMd" color="textMuted">
                {'★'.repeat(3 - licao.estrelas)}
              </AppText>
            </AppText>
          ) : (
            <Pill label={`+${licao.xp} XP`} tone="xp" />
          )}
        </View>
      </View>
      <Icon name="chevron-right" size={24} color="textMuted" />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  cabecalho: { gap: spacing.md, marginBottom: spacing.xs },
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
  itemProximo: { borderColor: colors.positive, borderWidth: 1.5 },
  pressed: { transform: [{ scale: 0.99 }] },
  no: {
    width: sizes.lessonNode - 8,
    height: sizes.lessonNode - 8,
    borderRadius: radii.full,
    backgroundColor: colors.cardRaised,
    alignItems: 'center',
    justifyContent: 'center',
  },
  noConcluido: { backgroundColor: colors.positive },
  noProximo: { backgroundColor: colors.positive, borderWidth: 4, borderColor: 'rgba(0, 245, 155, 0.35)' },
  textos: { flex: 1, gap: 2 },
  linha: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, flexWrap: 'wrap' },
});
