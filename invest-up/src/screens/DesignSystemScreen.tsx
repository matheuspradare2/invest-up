import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { StackScreen } from '@/components/navigation/StackScreen';
import { AppText, Button, Card, Pill, ProgressBar, ProgressRing, TextField } from '@/components/ui';
import { colors, palette, radii, spacing, typography, type TypographyVariant } from '@/theme';

const swatches = [
  ['superfície', palette.surface],
  ['container', palette.surfaceContainer],
  ['container alto', palette.surfaceContainerHigh],
  ['crescimento', colors.positive],
  ['xp', colors.xp],
  ['dados', colors.data],
  ['coral', colors.negative],
  ['âmbar', colors.warning],
] as const;

/** Vitrine do Kinetic Obsidian para conferir os componentes contra o Stitch. */
export function DesignSystemScreen() {
  return (
    <StackScreen>
      <Secao titulo="Cores">
        <View style={styles.swatches}>
          {swatches.map(([nome, valor]) => (
            <View key={nome} style={styles.swatch}>
              <View style={[styles.chip, { backgroundColor: valor }]} />
              <AppText variant="bodySm" color="textMuted">
                {nome}
              </AppText>
            </View>
          ))}
        </View>
      </Secao>

      <Secao titulo="Tipografia">
        {(Object.keys(typography) as TypographyVariant[]).map((variant) => (
          <AppText key={variant} variant={variant}>
            {variant}
          </AppText>
        ))}
      </Secao>

      <Secao titulo="Botões">
        <Button label="Começar lição (+40 XP)" icon="play-arrow" fullWidth />
        <Button label="Resgatar bônus" variant="secondary" icon="bolt" fullWidth />
        <Button label="Ir para o simulador" variant="ghost" icon="arrow-forward" fullWidth />
      </Secao>

      <Secao titulo="Pílulas">
        <View style={styles.wrap}>
          <Pill emoji="🔥" label="5d" />
          <Pill emoji="⚡" label="1.420 XP" tone="xp" glow />
          <Pill label="Nível 4" tone="xpSolid" caps />
          <Pill label="+8,4%" tone="positive" caps />
          <Pill label="Popular" tone="positiveSolid" caps />
          <Pill label="Protegido" tone="sunken" icon="shield" caps />
        </View>
      </Secao>

      <Secao titulo="Campos">
        <TextField label="Com dica" placeholder="Digite algo" dica="Texto de ajuda abaixo do campo." icone="search" />
        <TextField label="Com erro" value="abc" erro="Informe um e-mail válido." icone="alternate-email" />
      </Secao>

      <Secao titulo="Progresso">
        <Card tone="raised" style={styles.progresso}>
          <ProgressRing progress={0.82}>
            <AppText variant="headlineMd" tabular>
              82%
            </AppText>
          </ProgressRing>
          <View style={styles.flex}>
            <AppText variant="titleLg">Poupador Esperto</AppText>
            <ProgressBar progress={0.82} />
            <ProgressBar progress={0.4} tone="xp" height={8} />
          </View>
        </Card>
      </Secao>
    </StackScreen>
  );
}

function Secao({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <View style={styles.secao}>
      <AppText variant="labelCaps" color="textMuted">
        {titulo}
      </AppText>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  secao: { gap: spacing.sm, marginBottom: spacing.md },
  swatches: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  swatch: { width: 72, gap: spacing.xs },
  chip: { height: 40, borderRadius: radii.md, borderWidth: 1, borderColor: colors.border },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  progresso: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  flex: { flex: 1, gap: spacing.sm },
});
