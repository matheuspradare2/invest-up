import { Inter_400Regular, Inter_500Medium, Inter_600SemiBold, Inter_700Bold } from '@expo-google-fonts/inter';
import {
  PlusJakartaSans_600SemiBold,
  PlusJakartaSans_700Bold,
  PlusJakartaSans_800ExtraBold,
  useFonts,
} from '@expo-google-fonts/plus-jakarta-sans';
import { DarkTheme, NavigationContainer, type Theme } from '@react-navigation/native';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { UsuarioProvider } from '@/context/UsuarioContext';
import { RootNavigator } from '@/navigation/RootNavigator';
import { colors } from '@/theme';

SplashScreen.preventAutoHideAsync();

const temaNavegacao: Theme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    primary: colors.positive,
    background: colors.background,
    card: colors.backgroundDeep,
    text: colors.text,
    border: colors.border,
  },
};

export default function App() {
  const [fontesCarregadas, erroFontes] = useFonts({
    PlusJakartaSans_600SemiBold,
    PlusJakartaSans_700Bold,
    PlusJakartaSans_800ExtraBold,
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
  });

  useEffect(() => {
    if (fontesCarregadas || erroFontes) SplashScreen.hideAsync();
  }, [fontesCarregadas, erroFontes]);

  if (!fontesCarregadas && !erroFontes) return null;

  return (
    <SafeAreaProvider>
      <UsuarioProvider>
        <NavigationContainer theme={temaNavegacao} documentTitle={{ formatter: (opcoes) => `${opcoes?.title ?? 'Invest Up'} · Invest Up` }}>
          <StatusBar style="light" />
          <RootNavigator />
        </NavigationContainer>
      </UsuarioProvider>
    </SafeAreaProvider>
  );
}
