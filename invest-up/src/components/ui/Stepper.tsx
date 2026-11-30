import { Pressable, StyleSheet, View } from 'react-native';

import { colors, radii, sizes, spacing } from '@/theme';

import { AppText } from './AppText';
import { Icon } from './Icon';

type StepperProps = {
  rotulo: string;
  valor: number;
  min: number;
  max: number;
  passo: number;
  formatar?: (valor: number) => string;
  onChange: (valor: number) => void;
};

/** Ajuste de valor com botões − e + (usado na "Máquina do tempo" do simulador). */
export function Stepper({ rotulo, valor, min, max, passo, formatar = String, onChange }: StepperProps) {
  const mudar = (delta: number) => onChange(Math.min(max, Math.max(min, valor + delta)));

  return (
    <View style={styles.linha}>
      <AppText color="textMuted" style={styles.rotulo}>
        {rotulo}
      </AppText>
      <View style={styles.controle}>
        <Botao icone="remove" desabilitado={valor <= min} onPress={() => mudar(-passo)} rotulo={`Diminuir ${rotulo}`} />
        <AppText variant="labelLg" tabular align="center" style={styles.valor}>
          {formatar(valor)}
        </AppText>
        <Botao icone="add" desabilitado={valor >= max} onPress={() => mudar(passo)} rotulo={`Aumentar ${rotulo}`} />
      </View>
    </View>
  );
}

function Botao({ icone, desabilitado, onPress, rotulo }: { icone: 'add' | 'remove'; desabilitado: boolean; onPress: () => void; rotulo: string }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={rotulo}
      disabled={desabilitado}
      onPress={onPress}
      style={({ pressed }) => [styles.botao, desabilitado && styles.desabilitado, pressed && styles.pressed]}
    >
      <Icon name={icone} size={20} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  linha: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.sm },
  rotulo: { flex: 1 },
  controle: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  valor: { minWidth: 96 },
  botao: {
    width: sizes.touchTarget - 8,
    height: sizes.touchTarget - 8,
    borderRadius: radii.full,
    backgroundColor: colors.cardRaised,
    alignItems: 'center',
    justifyContent: 'center',
  },
  desabilitado: { opacity: 0.35 },
  pressed: { transform: [{ scale: 0.95 }] },
});
