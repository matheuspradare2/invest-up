import { StyleSheet, View } from 'react-native';

import { AppText, Card, ErrorState, Icon, LoadingState } from '@/components/ui';
import { useRequisicao } from '@/hooks/useRequisicao';
import { buscarIndicadores } from '@/services/externas';
import { spacing } from '@/theme';
import { formatarPercentual } from '@/utils/formatar';

/** Selic, CDI e IPCA em tempo real pela API do Banco Central (RF06). */
export function IndicadoresCard() {
  const { dados, carregando, erro, recarregar } = useRequisicao(buscarIndicadores, []);

  if (erro) return <ErrorState mensagem={erro} onTentarNovamente={recarregar} />;

  return (
    <Card tone="default" style={styles.card}>
      <View style={styles.cabecalho}>
        <Icon name="account-balance" size={20} color="data" />
        <AppText variant="titleLg" style={styles.flex}>
          Indicadores de hoje
        </AppText>
        <AppText variant="labelCaps" color="textMuted">
          Banco Central
        </AppText>
      </View>

      {carregando && !dados ? (
        <LoadingState compacto mensagem="Consultando o Banco Central…" />
      ) : (
        dados && (
          <View style={styles.grade}>
            <Indicador rotulo="Selic" valor={dados.selic.valor} legenda="ao ano" />
            <Indicador rotulo="CDI" valor={dados.cdi.valor} legenda="ao ano" />
            <Indicador rotulo="IPCA" valor={dados.ipca12m.valor} legenda="em 12 meses" />
          </View>
        )
      )}
      <AppText variant="bodySm" color="textMuted">
        Se o seu dinheiro rende menos que o IPCA, ele está perdendo poder de compra.
      </AppText>
    </Card>
  );
}

function Indicador({ rotulo, valor, legenda }: { rotulo: string; valor: number; legenda: string }) {
  return (
    <View style={styles.indicador}>
      <AppText variant="labelCaps" color="textMuted">
        {rotulo}
      </AppText>
      <AppText variant="headlineMd" color="dataText" tabular>
        {formatarPercentual(valor, false)}
      </AppText>
      <AppText variant="bodySm" color="textMuted">
        {legenda}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { gap: spacing.md },
  cabecalho: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  flex: { flex: 1 },
  grade: { flexDirection: 'row', justifyContent: 'space-between', gap: spacing.sm },
  indicador: { flex: 1, gap: 2 },
});
