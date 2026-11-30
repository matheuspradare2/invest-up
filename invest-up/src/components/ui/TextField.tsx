import { useState } from 'react';
import { StyleSheet, TextInput, View, type TextInputProps } from 'react-native';

import { colors, fontFamilies, radii, sizes, spacing } from '@/theme';

import { AppText } from './AppText';
import { Icon, type IconName } from './Icon';

export type TextFieldProps = TextInputProps & {
  label?: string;
  erro?: string | null;
  dica?: string;
  icone?: IconName;
};

/** Campo de texto do DESIGN.md: 56px, borda verde no foco, mensagem de erro abaixo. */
export function TextField({ label, erro, dica, icone, style, onFocus, onBlur, ...rest }: TextFieldProps) {
  const [focado, setFocado] = useState(false);
  const corBorda = erro ? colors.negative : focado ? colors.positive : colors.cardRaised;

  return (
    <View style={styles.wrapper}>
      {label && (
        <AppText variant="labelMd" color="textMuted">
          {label}
        </AppText>
      )}
      <View style={[styles.campo, { borderColor: corBorda }, focado && !erro && styles.focado]}>
        {icone && <Icon name={icone} size={20} color="textMuted" />}
        <TextInput
          placeholderTextColor={colors.textMuted}
          selectionColor={colors.positive}
          accessibilityLabel={label}
          style={[styles.input, style]}
          onFocus={(e) => {
            setFocado(true);
            onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocado(false);
            onBlur?.(e);
          }}
          {...rest}
        />
      </View>
      {erro ? (
        <AppText variant="bodySm" color="negative" accessibilityLiveRegion="polite">
          {erro}
        </AppText>
      ) : (
        dica && (
          <AppText variant="bodySm" color="textMuted">
            {dica}
          </AppText>
        )
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { gap: spacing.xs },
  campo: {
    minHeight: sizes.inputHeight,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: radii.md,
    borderWidth: 1.5,
    backgroundColor: colors.cardSunken,
  },
  focado: { boxShadow: '0 0 0 3px rgba(0, 245, 155, 0.15)' },
  input: {
    flex: 1,
    alignSelf: 'stretch',
    color: colors.text,
    fontFamily: fontFamilies.body.regular,
    fontSize: 16,
    outlineWidth: 0,
  },
});
