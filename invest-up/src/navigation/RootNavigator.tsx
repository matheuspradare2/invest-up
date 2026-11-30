import { createNativeStackNavigator, type NativeStackNavigationOptions } from '@react-navigation/native-stack';
import { ScrollView, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ServidorForm } from '@/components/ServidorForm';
import { AppText, ErrorState, LoadingState } from '@/components/ui';
import { useUsuario } from '@/context/UsuarioContext';
import { AtivoScreen } from '@/screens/AtivoScreen';
import { AtivosScreen } from '@/screens/AtivosScreen';
import { DesignSystemScreen } from '@/screens/DesignSystemScreen';
import { EditarPerfilScreen } from '@/screens/EditarPerfilScreen';
import { EntrarScreen } from '@/screens/EntrarScreen';
import { LicaoScreen } from '@/screens/LicaoScreen';
import { OnboardingScreen } from '@/screens/OnboardingScreen';
import { ServidorScreen } from '@/screens/ServidorScreen';
import { colors, fontFamilies, spacing } from '@/theme';

import { AbasNavigator } from './AbasNavigator';
import type { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

const opcoesPadrao: NativeStackNavigationOptions = {
  headerStyle: { backgroundColor: colors.backgroundDeep },
  headerTintColor: colors.text,
  headerTitleStyle: { fontFamily: fontFamilies.display.bold },
  headerShadowVisible: false,
  headerBackButtonDisplayMode: 'minimal',
  contentStyle: { backgroundColor: colors.background },
};

/**
 * Stack Navigation raiz.
 * Sem usuário: cadastro/entrada. Com usuário: abas + telas que abrem por cima (com parâmetros).
 */
export function RootNavigator() {
  const { usuario, carregando, mensagemCarregando, erro, tentarNovamente } = useUsuario();
  const insets = useSafeAreaInsets();

  if (carregando) return <LoadingState mensagem={mensagemCarregando} />;
  if (erro) {
    // Sem backend não há navegação: mostra o erro e já deixa trocar o endereço do servidor
    return (
      <ScrollView
        style={styles.erro}
        contentContainerStyle={[styles.erroConteudo, { paddingTop: insets.top + spacing.lg, paddingBottom: insets.bottom + spacing.lg }]}
        keyboardShouldPersistTaps="handled"
      >
        <ErrorState mensagem={erro} onTentarNovamente={tentarNovamente} />
        <AppText variant="titleLg">Endereço do servidor</AppText>
        <ServidorForm onSalvo={tentarNovamente} />
      </ScrollView>
    );
  }

  return (
    <Stack.Navigator screenOptions={opcoesPadrao}>
      {usuario ? (
        <>
          <Stack.Screen name="Abas" component={AbasNavigator} options={{ headerShown: false, title: 'Invest Up' }} />
          <Stack.Screen name="Licao" component={LicaoScreen} options={({ route }) => ({ title: route.params.titulo })} />
          <Stack.Screen name="Ativos" component={AtivosScreen} options={{ title: 'Explorar ativos' }} />
          <Stack.Screen name="Ativo" component={AtivoScreen} options={({ route }) => ({ title: route.params.ticker })} />
          <Stack.Screen name="EditarPerfil" component={EditarPerfilScreen} options={{ title: 'Editar perfil' }} />
          <Stack.Screen name="DesignSystem" component={DesignSystemScreen} options={{ title: 'Design system' }} />
        </>
      ) : (
        <>
          <Stack.Screen name="Onboarding" component={OnboardingScreen} options={{ headerShown: false, title: 'Bem-vindo' }} />
          <Stack.Screen name="Entrar" component={EntrarScreen} options={{ title: 'Entrar' }} />
        </>
      )}
      <Stack.Screen name="Servidor" component={ServidorScreen} options={{ title: 'Servidor' }} />
    </Stack.Navigator>
  );
}

const styles = StyleSheet.create({
  erro: { flex: 1, backgroundColor: colors.background },
  erroConteudo: { flexGrow: 1, justifyContent: 'center', paddingHorizontal: spacing.margin, gap: spacing.md },
});
