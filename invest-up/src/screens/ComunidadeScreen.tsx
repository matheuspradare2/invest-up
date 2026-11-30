import { useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';

import { TabScreen, useConteudoAba } from '@/components/navigation/TabScreen';
import { AppText, Avatar, Card, EmptyState, ErrorState, LoadingState, Pill, TextField } from '@/components/ui';
import { useUsuarioLogado } from '@/context/UsuarioContext';
import { useDebounce, useRequisicao } from '@/hooks/useRequisicao';
import { listarUsuarios } from '@/services/investUp';
import type { UsuarioRanking } from '@/services/types';
import { brand, colors, radii, spacing } from '@/theme';
import { formatarNumero } from '@/utils/formatar';
import { calcularNivel } from '@/utils/nivel';

const MEDALHAS = ['🥇', '🥈', '🥉'];

/** Tela 8 — Ranking da comunidade (PRD §4.7): FlatList ordenada por XP, com busca por nome. */
export function ComunidadeScreen() {
  const { usuario } = useUsuarioLogado();
  const conteudo = useConteudoAba();
  const [busca, setBusca] = useState('');
  const buscaAtrasada = useDebounce(busca);

  const { dados, carregando, erro, recarregar } = useRequisicao(() => listarUsuarios(buscaAtrasada), [buscaAtrasada]);

  return (
    <TabScreen rolagem={false}>
      <FlatList
        data={erro ? [] : (dados ?? [])}
        keyExtractor={(u) => String(u.id)}
        contentContainerStyle={conteudo}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        onRefresh={recarregar}
        refreshing={carregando && dados !== null}
        ListHeaderComponent={
          <View style={styles.cabecalho}>
            <AppText variant="headlineLg" accessibilityRole="header">
              Ranking
            </AppText>
            <Card tone="raised" style={styles.banner}>
              <AppText style={styles.trofeu}>🏆</AppText>
              <View style={styles.flex}>
                <AppText variant="titleLg">Você está em #{usuario.estatisticas.ranking}</AppText>
                <AppText variant="bodySm" color="textMuted">
                  Conclua lições para ganhar XP e subir na classificação.
                </AppText>
              </View>
            </Card>
            <TextField
              placeholder="Buscar pessoa pelo nome"
              value={busca}
              onChangeText={setBusca}
              icone="search"
              accessibilityLabel="Buscar pessoa"
            />
          </View>
        }
        ListEmptyComponent={
          erro ? (
            <ErrorState mensagem={erro} onTentarNovamente={recarregar} />
          ) : carregando ? (
            <LoadingState compacto mensagem="Carregando ranking…" />
          ) : (
            <EmptyState icone="person-search" titulo="Ninguém encontrado" mensagem="Confira o nome digitado." />
          )
        }
        renderItem={({ item }) => <ItemRanking pessoa={item} souEu={item.id === usuario.id} />}
      />
    </TabScreen>
  );
}

function ItemRanking({ pessoa, souEu }: { pessoa: UsuarioRanking; souEu: boolean }) {
  const { titulo } = calcularNivel(pessoa.xp);
  return (
    <View style={[styles.item, souEu && styles.itemEu]}>
      <AppText variant="headlineMd" align="center" style={styles.posicao} tabular>
        {MEDALHAS[pessoa.ranking - 1] ?? pessoa.ranking}
      </AppText>
      <Avatar nome={pessoa.nome} destaque={souEu} />
      <View style={styles.flex}>
        <View style={styles.linha}>
          <AppText variant="labelLg" numberOfLines={1}>
            {pessoa.nome}
          </AppText>
          {souEu && <Pill label="Você" tone="positiveSolid" caps />}
        </View>
        <AppText variant="bodySm" color="textMuted" numberOfLines={1}>
          {titulo} • {pessoa.licoesConcluidas} lições
        </AppText>
      </View>
      <AppText variant="labelLg" color="xpText" tabular>
        {formatarNumero(pessoa.xp)} XP
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  cabecalho: { gap: spacing.md, marginBottom: spacing.xs },
  banner: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  trofeu: { fontSize: 36, lineHeight: 44 },
  flex: { flex: 1, gap: 2 },
  linha: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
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
  itemEu: { borderColor: brand.xp, borderWidth: 1.5, backgroundColor: colors.cardRaised },
  posicao: { width: 36 },
});
