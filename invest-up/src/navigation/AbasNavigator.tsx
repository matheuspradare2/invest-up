import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { TabBar } from '@/components/navigation/TabBar';
import { TABS } from '@/components/navigation/tabs';
import { ComunidadeScreen } from '@/screens/ComunidadeScreen';
import { InicioScreen } from '@/screens/InicioScreen';
import { PerfilScreen } from '@/screens/PerfilScreen';
import { SimuladorScreen } from '@/screens/SimuladorScreen';
import { TrilhaScreen } from '@/screens/TrilhaScreen';
import { colors } from '@/theme';

import type { AbasParamList } from './types';

const Tab = createBottomTabNavigator<AbasParamList>();

const titulo = (nome: keyof AbasParamList) => TABS.find((t) => t.name === nome)?.title;

/** Bottom Tab Navigation: as 5 áreas principais do app, com a barra customizada do Stitch. */
export function AbasNavigator() {
  return (
    <Tab.Navigator
      tabBar={(props) => <TabBar {...props} />}
      screenOptions={{ headerShown: false, sceneStyle: { backgroundColor: colors.background } }}
    >
      <Tab.Screen name="Inicio" component={InicioScreen} options={{ title: titulo('Inicio') }} />
      <Tab.Screen name="Trilha" component={TrilhaScreen} options={{ title: titulo('Trilha') }} />
      <Tab.Screen name="Simulador" component={SimuladorScreen} options={{ title: titulo('Simulador') }} />
      <Tab.Screen name="Comunidade" component={ComunidadeScreen} options={{ title: titulo('Comunidade') }} />
      <Tab.Screen name="Perfil" component={PerfilScreen} options={{ title: titulo('Perfil') }} />
    </Tab.Navigator>
  );
}
