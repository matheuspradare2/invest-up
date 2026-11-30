import { StyleSheet, View } from 'react-native';

import { IndicadoresCard } from '@/components/IndicadoresCard';
import { TabScreen } from '@/components/navigation/TabScreen';
import { AppText, Button, Card, ErrorState, Pill, ProgressBar, ProgressRing, StatTile } from '@/components/ui';
import { useUsuarioLogado } from '@/context/UsuarioContext';
import { useRequisicao } from '@/hooks/useRequisicao';
import type { AbaScreenProps } from '@/navigation/types';
import { listarLicoes } from '@/services/investUp';
import { colors, radii, spacing } from '@/theme';
import { formatarMoeda } from '@/utils/formatar';
import { calcularNivel } from '@/utils/nivel';

/** Tela 2 — Início (PRD §4.2): nível, progresso, próxima lição, indicadores e resumo. */
export function InicioScreen({ navigation }: AbaScreenProps<'Inicio'>) {
  const { usuario, recarregar: recarregarUsuario } = useUsuarioLogado();
  const licoes = useRequisicao(() => listarLicoes({ usuarioId: usuario.id }), [usuario.id]);

  const nivel = calcularNivel(usuario.xp);
  const { estatisticas } = usuario;
  const proxima = licoes.dados?.find((l) => !l.concluida);
  const progressoTrilha = estatisticas.totalLicoes ? estatisticas.licoesConcluidas / estatisticas.totalLicoes : 0;

  return (
    <TabScreen
      disclaimer
      atualizando={licoes.carregando && licoes.dados !== null}
      onAtualizar={() => {
        licoes.recarregar();
        recarregarUsuario();
      }}
    >
      <Card tone="raised" style={styles.hero}>
        <View style={styles.linhaEntre}>
          <AppText variant="headlineLg" style={styles.flex}>
            Olá, {usuario.nome.split(' ')[0]}! 👋
          </AppText>
          <Pill emoji="🔥" label={`${estatisticas.sequenciaDias} dia(s) seguidos`} tone="sunken" />
        </View>
        <View style={styles.linhaEntre}>
          <View style={styles.linha}>
            <Pill label={`Nível ${nivel.nivel}`} tone="xpSolid" caps />
            <AppText variant="titleLg">{nivel.titulo}</AppText>
          </View>
          <AppText variant="labelMd" color="textMuted" tabular>
            {nivel.xpNoNivel} / {nivel.xpDoNivel} XP
          </AppText>
        </View>
        <ProgressBar progress={nivel.progresso} />
        <AppText variant="bodySm" color="textMuted">
          Faltam {nivel.faltam} XP para o nível {nivel.nivel + 1}: {nivel.proximoTitulo}
        </AppText>
      </Card>

      <Card style={styles.dominio}>
        <ProgressRing progress={progressoTrilha}>
          <AppText variant="headlineMd" tabular>
            {Math.round(progressoTrilha * 100)}%
          </AppText>
          <AppText variant="labelCaps" color="textMuted">
            Trilha
          </AppText>
        </ProgressRing>
        <View style={styles.flexGap}>
          <AppText variant="titleLg">Seu domínio</AppText>
          <AppText color="textMuted">
            {estatisticas.licoesConcluidas} de {estatisticas.totalLicoes} lições concluídas
          </AppText>
          <Pill label={`${estatisticas.estrelas} estrelas conquistadas`} emoji="⭐" tone="xp" />
        </View>
      </Card>

      {licoes.erro ? (
        <ErrorState mensagem={licoes.erro} onTentarNovamente={licoes.recarregar} />
      ) : (
        <Card tone="raised" padding="lg" style={styles.proxima}>
          <Pill label={proxima ? `A seguir • ${proxima.duracaoMin} min` : 'Trilha completa'} tone="sunken" caps />
          <AppText variant="headlineMd">{proxima ? proxima.titulo : 'Você concluiu todas as lições! 🎉'}</AppText>
          <AppText color="textMuted" numberOfLines={2}>
            {proxima ? proxima.resumo : 'Refaça as lições para conquistar 3 estrelas em todas.'}
          </AppText>
          <Button
            label={proxima ? `Começar lição (+${proxima.xp} XP)` : 'Ver trilha'}
            icon="play-arrow"
            fullWidth
            disabled={licoes.carregando && !licoes.dados}
            onPress={() =>
              proxima
                ? navigation.navigate('Licao', { licaoId: proxima.id, titulo: proxima.titulo })
                : navigation.navigate('Trilha')
            }
          />
        </Card>
      )}

      <IndicadoresCard />

      <View style={styles.linhaEntre}>
        <AppText variant="titleLg">Resumo</AppText>
        <AppText variant="labelCaps" color="textMuted">
          Do servidor
        </AppText>
      </View>
      <View style={styles.grade}>
        <StatTile
          icone="account-balance-wallet"
          rotulo="Carteira simulada"
          valor={formatarMoeda(estatisticas.valorInvestido)}
          corValor="positive"
          legenda={`${estatisticas.posicoes} ativo(s)`}
        />
        <StatTile
          icone="auto-stories"
          corIcone="dataText"
          rotulo="Lições"
          valor={`${estatisticas.licoesConcluidas} / ${estatisticas.totalLicoes}`}
          legenda="concluídas"
        />
        <StatTile icone="bolt" corIcone="xpIcon" rotulo="XP total" valor={String(usuario.xp)} legenda="pontos" />
        <StatTile
          icone="leaderboard"
          corIcone="data"
          rotulo="Ranking"
          valor={`#${estatisticas.ranking}`}
          legenda="entre os usuários"
        />
      </View>

      <Card style={styles.missao}>
        <View style={styles.linha}>
          <View style={styles.iconeMissao}>
            <AppText>📈</AppText>
          </View>
          <View style={styles.flexGap}>
            <AppText variant="labelCaps" color="xpText">
              Missão
            </AppText>
            <AppText variant="titleLg">Monte sua primeira carteira simulada</AppText>
            <AppText variant="bodySm" color="textMuted">
              Escolha um ativo, veja a cotação real e registre uma compra de mentira.
            </AppText>
          </View>
        </View>
        <Button
          label={estatisticas.posicoes > 0 ? 'Ver minha carteira' : 'Ir para o simulador'}
          variant="ghost"
          icon="arrow-forward"
          onPress={() => navigation.navigate('Simulador')}
        />
      </Card>
    </TabScreen>
  );
}

const styles = StyleSheet.create({
  hero: { gap: spacing.sm },
  linha: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  linhaEntre: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.sm, flexWrap: 'wrap' },
  flex: { flex: 1 },
  flexGap: { flex: 1, gap: spacing.xs },
  dominio: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  proxima: { gap: spacing.sm },
  grade: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  missao: { gap: spacing.md },
  iconeMissao: {
    width: 40,
    height: 40,
    borderRadius: radii.full,
    backgroundColor: colors.xpSoft,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-start',
  },
});
