import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText, Card, LoadingState, Stepper } from '@/components/ui';
import { useRequisicao } from '@/hooks/useRequisicao';
import { buscarIndicadores } from '@/services/externas';
import { brand, colors, radii, spacing } from '@/theme';
import { formatarMoeda, formatarPercentual } from '@/utils/formatar';

const TAXA_RESERVA = 10; // % a.a., usada só se o Banco Central estiver fora do ar

/** "Compound Magic" do PRD §4.5: aportes mensais rendendo o CDI real do Banco Central. */
export function MaquinaDoTempo() {
  const [aporte, setAporte] = useState(300);
  const [anos, setAnos] = useState(10);
  const { dados, carregando, erro } = useRequisicao(buscarIndicadores, []);

  const taxaAnual = dados?.cdi.valor ?? TAXA_RESERVA;
  const taxaMensal = (1 + taxaAnual / 100) ** (1 / 12) - 1;
  const meses = anos * 12;
  const total = aporte * (((1 + taxaMensal) ** meses - 1) / taxaMensal);
  const investido = aporte * meses;
  const juros = total - investido;

  return (
    <Card tone="raised" padding="lg" style={styles.card}>
      <AppText variant="labelCaps" color="dataText">
        Máquina do tempo
      </AppText>
      <AppText variant="titleLg">Quanto você teria investindo todo mês?</AppText>

      {carregando && !dados ? (
        <LoadingState compacto mensagem="Buscando o CDI no Banco Central…" />
      ) : (
        <AppText variant="bodySm" color={erro ? 'warning' : 'textMuted'}>
          {erro
            ? `Banco Central indisponível; usando ${TAXA_RESERVA}% ao ano como referência.`
            : `Rendendo 100% do CDI de hoje: ${formatarPercentual(taxaAnual, false)} ao ano (fonte: Banco Central).`}
        </AppText>
      )}

      <Stepper rotulo="Aporte mensal" valor={aporte} min={50} max={1500} passo={50} formatar={formatarMoeda} onChange={setAporte} />
      <Stepper rotulo="Prazo" valor={anos} min={1} max={30} passo={1} formatar={(v) => `${v} ano${v > 1 ? 's' : ''}`} onChange={setAnos} />

      <View style={styles.barra} accessibilityLabel={`Do total, ${formatarMoeda(investido)} é dinheiro seu e ${formatarMoeda(juros)} são juros`}>
        <View style={[styles.parte, { flex: investido, backgroundColor: brand.data }]} />
        <View style={[styles.parte, { flex: Math.max(juros, 0), backgroundColor: colors.positive }]} />
      </View>

      <View style={styles.resultado}>
        <Linha cor={brand.data} rotulo="Você investiu" valor={formatarMoeda(investido)} />
        <Linha cor={colors.positive} rotulo="Juros compostos" valor={formatarMoeda(juros)} />
      </View>
      <View style={styles.total}>
        <AppText color="textMuted">Total em {anos} ano(s)</AppText>
        <AppText variant="headlineLg" color="positive" tabular>
          {formatarMoeda(total)}
        </AppText>
      </View>
    </Card>
  );
}

function Linha({ cor, rotulo, valor }: { cor: string; rotulo: string; valor: string }) {
  return (
    <View style={styles.linha}>
      <View style={[styles.ponto, { backgroundColor: cor }]} />
      <AppText color="textMuted" style={styles.flex}>
        {rotulo}
      </AppText>
      <AppText variant="labelLg" tabular>
        {valor}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { gap: spacing.md },
  barra: { flexDirection: 'row', height: 14, borderRadius: radii.full, overflow: 'hidden', gap: 2 },
  parte: { height: '100%' },
  resultado: { gap: spacing.xs },
  linha: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  ponto: { width: 10, height: 10, borderRadius: radii.full },
  flex: { flex: 1 },
  total: { gap: 2, paddingTop: spacing.sm, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.border },
});
