import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { TabScreen } from '@/components/navigation/TabScreen';
import { AppText, Avatar, Button, Card, ErrorState, Icon, Pill, ProgressBar, StatTile, type IconName } from '@/components/ui';
import { useUsuarioLogado } from '@/context/UsuarioContext';
import type { AbaScreenProps } from '@/navigation/types';
import { mensagemDeErro } from '@/services/api';
import { excluirUsuario } from '@/services/investUp';
import { spacing } from '@/theme';
import { confirmar } from '@/utils/confirmar';
import { formatarData, formatarNumero } from '@/utils/formatar';
import { calcularNivel } from '@/utils/nivel';
import { EXPERIENCIAS, OBJETIVOS, PERFIS_RISCO, rotuloDe } from '@/utils/rotulos';

/** Tela 9 — Perfil (PRD §4.8): dados, estatísticas, preferências e exclusão da conta (RF04). */
export function PerfilScreen({ navigation }: AbaScreenProps<'Perfil'>) {
  const { usuario, sair, recarregar } = useUsuarioLogado();
  const [erro, setErro] = useState<string | null>(null);
  const [excluindo, setExcluindo] = useState(false);
  const [atualizando, setAtualizando] = useState(false);

  const nivel = calcularNivel(usuario.xp);
  const { estatisticas } = usuario;

  async function excluirConta() {
    const ok = await confirmar(
      'Excluir conta',
      'Seu perfil, sua carteira simulada e seu progresso serão apagados do servidor. Não dá para desfazer.',
      'Excluir',
    );
    if (!ok) return;
    setExcluindo(true);
    setErro(null);
    try {
      await excluirUsuario(usuario.id);
      await sair();
    } catch (e) {
      setErro(mensagemDeErro(e));
      setExcluindo(false);
    }
  }

  return (
    <TabScreen
      atualizando={atualizando}
      onAtualizar={async () => {
        setAtualizando(true);
        await recarregar().catch((e) => setErro(mensagemDeErro(e)));
        setAtualizando(false);
      }}
    >
      <Card tone="raised" padding="lg" style={styles.cabecalho}>
        <Avatar nome={usuario.nome} tamanho={80} destaque />
        <AppText variant="headlineMd" align="center">
          {usuario.nome}
        </AppText>
        <AppText color="textMuted" align="center">
          {usuario.email} • desde {formatarData(usuario.criadoEm)}
        </AppText>
        <Pill label={`Nível ${nivel.nivel} • ${nivel.titulo}`} tone="xpSolid" caps style={styles.centro} />
        <ProgressBar progress={nivel.progresso} tone="xp" />
      </Card>

      <View style={styles.grade}>
        <StatTile icone="local-fire-department" corIcone="warning" rotulo="Sequência" valor={`${estatisticas.sequenciaDias}d`} legenda="dias seguidos" />
        <StatTile icone="bolt" corIcone="xpIcon" rotulo="XP total" valor={formatarNumero(usuario.xp)} legenda="pontos" />
        <StatTile icone="school" corIcone="dataText" rotulo="Lições" valor={`${estatisticas.licoesConcluidas}`} legenda={`de ${estatisticas.totalLicoes}`} />
        <StatTile icone="star" corIcone="warning" rotulo="Estrelas" valor={`${estatisticas.estrelas}`} legenda={`de ${estatisticas.totalLicoes * 3}`} />
      </View>

      <Card style={styles.secao}>
        <AppText variant="titleLg">Preferências</AppText>
        <Preferencia icone="flag" rotulo="Objetivo" valor={rotuloDe(OBJETIVOS, usuario.objetivo)} />
        <Preferencia icone="school" rotulo="Experiência" valor={rotuloDe(EXPERIENCIAS, usuario.experiencia)} />
        <Preferencia icone="speed" rotulo="Perfil de risco" valor={rotuloDe(PERFIS_RISCO, usuario.perfilRisco)} />
        <Button label="Editar perfil" variant="ghost" icon="edit" onPress={() => navigation.navigate('EditarPerfil')} fullWidth />
      </Card>

      {erro && <ErrorState mensagem={erro} />}

      <Button label="Configurar servidor" variant="ghost" icon="dns" onPress={() => navigation.navigate('Servidor')} fullWidth />
      <Button label="Ver design system" variant="ghost" icon="palette" onPress={() => navigation.navigate('DesignSystem')} fullWidth />
      <Button label="Sair" variant="ghost" icon="logout" onPress={sair} fullWidth />
      <Button
        label={excluindo ? 'Excluindo…' : 'Excluir conta'}
        variant="ghost"
        icon="delete-forever"
        onPress={excluirConta}
        disabled={excluindo}
        fullWidth
      />
    </TabScreen>
  );
}

function Preferencia({ icone, rotulo, valor }: { icone: IconName; rotulo: string; valor: string }) {
  return (
    <View style={styles.preferencia}>
      <Icon name={icone} size={20} color="textMuted" />
      <AppText color="textMuted" style={styles.flex}>
        {rotulo}
      </AppText>
      <AppText variant="labelLg">{valor}</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  cabecalho: { alignItems: 'center', gap: spacing.sm },
  centro: { alignSelf: 'center' },
  grade: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  secao: { gap: spacing.md },
  preferencia: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, minHeight: 32 },
  flex: { flex: 1 },
});
