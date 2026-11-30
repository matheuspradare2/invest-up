import { FlatList, Pressable, StyleSheet, View } from 'react-native';

import { MaquinaDoTempo } from '@/components/MaquinaDoTempo';
import { TabScreen, useConteudoAba } from '@/components/navigation/TabScreen';
import { AppText, Button, Card, Disclaimer, EmptyState, ErrorState, Icon, LoadingState, Pill } from '@/components/ui';
import { useUsuarioLogado } from '@/context/UsuarioContext';
import { useRequisicao } from '@/hooks/useRequisicao';
import type { AbaScreenProps } from '@/navigation/types';
import { buscarCotacao, type Cotacao } from '@/services/externas';
import { listarPosicoes } from '@/services/investUp';
import type { Posicao, TipoAtivo } from '@/services/types';
import { brand, colors, radii, spacing } from '@/theme';
import { formatarMoeda, formatarNumero, formatarPercentual } from '@/utils/formatar';
import { ROTULO_TIPO } from '@/utils/rotulos';

type PosicaoComCotacao = Posicao & { cotacao: Cotacao | null };

const COR_TIPO: Record<TipoAtivo, string> = {
  acao: brand.data,
  fii: colors.positive,
  etf: brand.xp,
  cripto: brand.amber,
};

/** Carteira do backend + cotação real de cada ativo (falha de uma cotação não derruba a tela). */
async function carregarCarteira(usuarioId: number): Promise<PosicaoComCotacao[]> {
  const posicoes = await listarPosicoes(usuarioId);
  const cotacoes = await Promise.allSettled(posicoes.map((p) => buscarCotacao(p.ativo)));
  return posicoes.map((p, i) => {
    const c = cotacoes[i];
    return { ...p, cotacao: c.status === 'fulfilled' ? c.value : null };
  });
}

/** Tela 5 — Simulador (PRD §4.5): carteira simulada em FlatList + máquina do tempo. */
export function SimuladorScreen({ navigation }: AbaScreenProps<'Simulador'>) {
  const { usuario } = useUsuarioLogado();
  const conteudo = useConteudoAba();
  const { dados, carregando, erro, recarregar } = useRequisicao(() => carregarCarteira(usuario.id), [usuario.id]);

  const posicoes = dados ?? [];
  const investido = posicoes.reduce((soma, p) => soma + p.valorInvestido, 0);
  const atual = posicoes.reduce((soma, p) => soma + (p.cotacao ? p.quantidade * p.cotacao.preco : p.valorInvestido), 0);
  const variacao = investido > 0 ? ((atual - investido) / investido) * 100 : 0;

  const porTipo = Object.entries(
    posicoes.reduce<Partial<Record<TipoAtivo, number>>>((acc, p) => {
      acc[p.ativo.tipo] = (acc[p.ativo.tipo] ?? 0) + p.valorInvestido;
      return acc;
    }, {}),
  ) as [TipoAtivo, number][];

  return (
    <TabScreen rolagem={false}>
      <FlatList
        data={erro ? [] : posicoes}
        keyExtractor={(p) => String(p.id)}
        contentContainerStyle={conteudo}
        showsVerticalScrollIndicator={false}
        onRefresh={recarregar}
        refreshing={carregando && dados !== null}
        ListHeaderComponent={
          <View style={styles.cabecalho}>
            <AppText variant="headlineLg" accessibilityRole="header">
              Carteira simulada
            </AppText>

            <Card tone="raised" padding="lg" style={styles.resumo}>
              <AppText variant="labelCaps" color="textMuted">
                Valor atual (cotações reais)
              </AppText>
              <AppText variant="displayHero" color="positive" tabular adjustsFontSizeToFit numberOfLines={1}>
                {formatarMoeda(atual)}
              </AppText>
              <View style={styles.linha}>
                <Pill
                  label={formatarPercentual(variacao)}
                  tone={variacao >= 0 ? 'positive' : 'neutral'}
                  icon={variacao >= 0 ? 'trending-up' : 'trending-down'}
                />
                <AppText variant="bodySm" color="textMuted">
                  sobre {formatarMoeda(investido)} investidos
                </AppText>
              </View>

              {porTipo.length > 0 && (
                <>
                  <View style={styles.barra}>
                    {porTipo.map(([tipo, valor]) => (
                      <View key={tipo} style={{ flex: valor, backgroundColor: COR_TIPO[tipo] }} />
                    ))}
                  </View>
                  <View style={styles.legenda}>
                    {porTipo.map(([tipo, valor]) => (
                      <View key={tipo} style={styles.linha}>
                        <View style={[styles.ponto, { backgroundColor: COR_TIPO[tipo] }]} />
                        <AppText variant="bodySm" color="textMuted">
                          {ROTULO_TIPO[tipo]} {Math.round((valor / investido) * 100)}%
                        </AppText>
                      </View>
                    ))}
                  </View>
                </>
              )}
            </Card>

            <Button label="Explorar ativos" icon="add" onPress={() => navigation.navigate('Ativos')} fullWidth />
            <AppText variant="titleLg">Suas posições</AppText>
          </View>
        }
        ListEmptyComponent={
          erro ? (
            <ErrorState mensagem={erro} onTentarNovamente={recarregar} />
          ) : carregando ? (
            <LoadingState compacto mensagem="Carregando carteira e cotações…" />
          ) : (
            <EmptyState
              icone="savings"
              titulo="Sua carteira está vazia"
              mensagem="Explore os ativos, veja a cotação real e registre sua primeira compra simulada."
            />
          )
        }
        renderItem={({ item }) => (
          <ItemPosicao posicao={item} onPress={() => navigation.navigate('Ativo', { ticker: item.ativo.ticker })} />
        )}
        ListFooterComponent={
          <View style={styles.rodape}>
            <MaquinaDoTempo />
            <Disclaimer />
          </View>
        }
      />
    </TabScreen>
  );
}

function ItemPosicao({ posicao, onPress }: { posicao: PosicaoComCotacao; onPress: () => void }) {
  const { ativo, cotacao } = posicao;
  const valorAtual = cotacao ? posicao.quantidade * cotacao.preco : null;
  const ganho = valorAtual !== null ? ((valorAtual - posicao.valorInvestido) / posicao.valorInvestido) * 100 : null;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${ativo.ticker}, ${formatarNumero(posicao.quantidade)} unidades`}
      onPress={onPress}
      style={({ pressed }) => [styles.item, pressed && styles.pressed]}
    >
      <View style={[styles.tag, { backgroundColor: COR_TIPO[ativo.tipo] }]}>
        <AppText variant="labelCaps" color="backgroundDeep">
          {ROTULO_TIPO[ativo.tipo]}
        </AppText>
      </View>
      <View style={styles.flex}>
        <AppText variant="labelLg">{ativo.ticker}</AppText>
        <AppText variant="bodySm" color="textMuted" numberOfLines={1}>
          {formatarNumero(posicao.quantidade)} × {formatarMoeda(posicao.precoMedio)}
        </AppText>
      </View>
      <View style={styles.direita}>
        <AppText variant="labelLg" tabular>
          {formatarMoeda(valorAtual ?? posicao.valorInvestido)}
        </AppText>
        {ganho !== null ? (
          <AppText variant="bodySm" color={ganho >= 0 ? 'positive' : 'negative'} tabular>
            {formatarPercentual(ganho)}
          </AppText>
        ) : (
          <AppText variant="bodySm" color="warning">
            sem cotação
          </AppText>
        )}
      </View>
      <Icon name="chevron-right" size={22} color="textMuted" />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  cabecalho: { gap: spacing.md },
  resumo: { gap: spacing.sm },
  linha: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  barra: { flexDirection: 'row', height: 12, borderRadius: radii.full, overflow: 'hidden', gap: 2, marginTop: spacing.sm },
  legenda: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md },
  ponto: { width: 10, height: 10, borderRadius: radii.full },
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
  tag: { paddingHorizontal: spacing.sm, paddingVertical: spacing.xs, borderRadius: radii.full, minWidth: 52, alignItems: 'center' },
  flex: { flex: 1 },
  direita: { alignItems: 'flex-end' },
  rodape: { gap: spacing.md, marginTop: spacing.md },
});
