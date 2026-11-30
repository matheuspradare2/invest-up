import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { StackScreen } from '@/components/navigation/StackScreen';
import { AppText, Button, Card, ErrorState, Icon, LoadingState, OptionCard, Pill } from '@/components/ui';
import { useUsuarioLogado } from '@/context/UsuarioContext';
import { useRequisicao } from '@/hooks/useRequisicao';
import type { StackScreenProps } from '@/navigation/types';
import { mensagemDeErro } from '@/services/api';
import { obterLicao, refazerLicao, responderQuiz } from '@/services/investUp';
import type { ResultadoQuiz } from '@/services/types';
import { colors, radii, spacing } from '@/theme';
import { avisar, confirmar } from '@/utils/confirmar';
import { NIVEIS_LICAO, rotuloDe } from '@/utils/rotulos';

/** Tela 4 — Lição + quiz (PRD §4.4). Recebe `licaoId` por parâmetro de navegação. */
export function LicaoScreen({ route, navigation }: StackScreenProps<'Licao'>) {
  const { licaoId } = route.params;
  const { usuario, recarregar: recarregarUsuario } = useUsuarioLogado();
  const { dados: licao, carregando, erro, recarregar } = useRequisicao(
    () => obterLicao(licaoId, usuario.id),
    [licaoId, usuario.id],
  );

  const [escolha, setEscolha] = useState<number | null>(null);
  const [tentativa, setTentativa] = useState(1);
  const [resultado, setResultado] = useState<ResultadoQuiz | null>(null);
  const [enviando, setEnviando] = useState(false);
  const [erroEnvio, setErroEnvio] = useState<string | null>(null);

  if (carregando && !licao) return <LoadingState mensagem="Abrindo a lição…" />;
  if (erro || !licao) {
    return (
      <StackScreen>
        <ErrorState mensagem={erro ?? 'Lição não encontrada.'} onTentarNovamente={recarregar} />
      </StackScreen>
    );
  }

  async function verificar() {
    if (escolha === null || !licao) return;
    setEnviando(true);
    setErroEnvio(null);
    try {
      const r = await responderQuiz(usuario.id, { licaoId: licao.id, resposta: escolha, tentativa });
      setResultado(r);
      if (r.correta) {
        await recarregarUsuario();
      } else {
        setTentativa((t) => t + 1);
      }
    } catch (e) {
      setErroEnvio(mensagemDeErro(e));
    } finally {
      setEnviando(false);
    }
  }

  async function refazer() {
    if (!licao) return;
    const ok = await confirmar('Refazer lição', `Seu progresso e os ${licao.xp} XP desta lição serão removidos.`, 'Refazer');
    if (!ok) return;
    try {
      await refazerLicao(usuario.id, licao.id);
      await recarregarUsuario();
      setResultado(null);
      setEscolha(null);
      setTentativa(1);
      recarregar();
    } catch (e) {
      avisar('Não foi possível refazer', mensagemDeErro(e));
    }
  }

  const acertou = resultado?.correta === true;
  const respondida = acertou || (licao.concluida && !resultado);

  return (
    <StackScreen disclaimer>
      <View style={styles.linha}>
        <Pill label={rotuloDe(NIVEIS_LICAO, licao.nivel)} tone="sunken" caps />
        <Pill label={`${licao.duracaoMin} min`} tone="neutral" caps />
        <Pill label={`+${licao.xp} XP`} tone="xp" />
      </View>
      <AppText variant="headlineLg" accessibilityRole="header">
        {licao.titulo}
      </AppText>
      <AppText variant="bodyLg" color="textMuted">
        {licao.resumo}
      </AppText>

      <Card style={styles.secao}>
        {licao.conteudo.split('\n\n').map((paragrafo) => (
          <AppText key={paragrafo} variant="bodyLg">
            {paragrafo}
          </AppText>
        ))}
      </Card>

      <Card tone="sunken" style={[styles.secao, styles.analogia]}>
        <View style={styles.linha}>
          <Icon name="lightbulb" size={20} color="warning" />
          <AppText variant="labelCaps" color="warning">
            No dia a dia
          </AppText>
        </View>
        <AppText variant="bodyLg">{licao.analogia}</AppText>
      </Card>

      <Card tone="raised" padding="lg" style={styles.secao}>
        <AppText variant="labelCaps" color="xpText">
          Quiz rápido
        </AppText>
        <AppText variant="titleLg">{licao.pergunta}</AppText>

        {respondida ? (
          <View style={styles.sucesso}>
            <AppText variant="headlineMd" color="warning" align="center">
              {'★'.repeat(resultado?.estrelas || licao.estrelas)}
              <AppText variant="headlineMd" color="textMuted">
                {'★'.repeat(3 - (resultado?.estrelas || licao.estrelas))}
              </AppText>
            </AppText>
            <AppText variant="titleLg" align="center">
              {acertou ? 'Resposta certa!' : 'Lição concluída'}
            </AppText>
            <AppText color="textMuted" align="center">
              {acertou && resultado?.xpGanho
                ? `Você ganhou ${resultado.xpGanho} XP. Total: ${resultado.xpTotal} XP.`
                : 'Você já ganhou o XP desta lição. Refaça para tentar 3 estrelas.'}
            </AppText>
            <Button label="Voltar para a trilha" icon="arrow-forward" fullWidth onPress={() => navigation.goBack()} />
            <Button label="Refazer lição" variant="ghost" icon="replay" fullWidth onPress={refazer} />
          </View>
        ) : (
          <>
            {licao.opcoes.map((opcao, indice) => (
              <OptionCard
                key={opcao}
                rotulo={opcao}
                selecionado={escolha === indice}
                estado={resultado && !resultado.correta && escolha === indice ? 'errado' : 'normal'}
                onPress={() => {
                  setEscolha(indice);
                  setResultado(null);
                }}
              />
            ))}
            {resultado && !resultado.correta && (
              <AppText color="negative" accessibilityLiveRegion="polite">
                Ainda não. Releia o texto acima e tente outra opção.
              </AppText>
            )}
            {erroEnvio && <ErrorState mensagem={erroEnvio} onTentarNovamente={verificar} />}
            <Button
              label={enviando ? 'Verificando…' : 'Verificar resposta'}
              icon="check"
              fullWidth
              disabled={escolha === null || enviando}
              onPress={verificar}
            />
          </>
        )}
      </Card>
    </StackScreen>
  );
}

const styles = StyleSheet.create({
  linha: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, flexWrap: 'wrap' },
  secao: { gap: spacing.md },
  analogia: { borderLeftWidth: 4, borderLeftColor: colors.warning, borderRadius: radii.md },
  sucesso: { gap: spacing.sm, alignItems: 'stretch' },
});
