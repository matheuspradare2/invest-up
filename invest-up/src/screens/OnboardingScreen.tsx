import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { PerfilForm } from '@/components/PerfilForm';
import { AppText, Button, Card, Icon, Logo } from '@/components/ui';
import { useUsuario } from '@/context/UsuarioContext';
import type { StackScreenProps } from '@/navigation/types';
import { criarUsuario } from '@/services/investUp';
import { colors, spacing } from '@/theme';

/** Tela 1 — Cadastro inicial (PRD §4.1): objetivo, experiência e perfil de risco. RF01. */
export function OnboardingScreen({ navigation }: StackScreenProps<'Onboarding'>) {
  const { entrar } = useUsuario();
  const insets = useSafeAreaInsets();

  return (
    <KeyboardAvoidingView style={styles.root} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView
        contentContainerStyle={[styles.conteudo, { paddingTop: insets.top + spacing.lg, paddingBottom: insets.bottom + spacing.xl }]}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.hero}>
          <Logo tamanho={80} />
          <AppText variant="displayHero" align="center">
            Invest Up
          </AppText>
          <AppText variant="bodyLg" color="textMuted" align="center">
            Aprenda a investir em lições de 2 minutos e pratique sem arriscar um centavo.
          </AppText>
        </View>

        <Card tone="sunken" style={styles.aviso}>
          <Icon name="verified-user" size={22} color="positive" />
          <AppText variant="bodySm" color="textMuted" style={styles.flex}>
            Tudo aqui é simulado: nenhuma conta bancária é conectada e nenhum dinheiro real é usado.
          </AppText>
        </Card>

        <PerfilForm
          textoBotao="Começar minha jornada"
          onEnviar={async (dados) => {
            await entrar(await criarUsuario(dados));
          }}
        />

        <Button label="Já tenho cadastro" variant="ghost" icon="login" onPress={() => navigation.navigate('Entrar')} fullWidth />
        <Button label="Configurar servidor" variant="ghost" icon="dns" onPress={() => navigation.navigate('Servidor')} fullWidth />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  conteudo: { paddingHorizontal: spacing.margin, gap: spacing.lg },
  hero: { alignItems: 'center', gap: spacing.sm, paddingVertical: spacing.md },
  aviso: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  flex: { flex: 1 },
});
