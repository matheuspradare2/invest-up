import { useEffect, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { StackScreen } from '@/components/navigation/StackScreen';
import { AppText, Button, Card, ErrorState, Icon, LoadingState, Pill, TextField } from '@/components/ui';
import { useUsuarioLogado } from '@/context/UsuarioContext';
import { useRequisicao } from '@/hooks/useRequisicao';
import type { StackScreenProps } from '@/navigation/types';
import { mensagemDeErro } from '@/services/api';
import { buscarCotacao } from '@/services/externas';
import { atualizarPosicao, criarPosicao, excluirPosicao, listarPosicoes, obterAtivo } from '@/services/investUp';
import type { Posicao } from '@/services/types';
import { spacing } from '@/theme';
import { avisar, confirmar } from '@/utils/confirmar';
import { formatarData, formatarMoeda, formatarNumero, formatarPercentual, lerNumero, numeroParaCampo } from '@/utils/formatar';
import { ROTULO_RISCO, ROTULO_TIPO } from '@/utils/rotulos';

type Erros = { quantidade?: string; preco?: string };

/** Tela 7 — Detalhe do ativo (PRD §4.6). Recebe `ticker`; cotação real + cadastro/edição/exclusão da posição. */
export function AtivoScreen({ route, navigation }: StackScreenProps<'Ativo'>) {
  const { ticker } = route.params;
  const { usuario, recarregar: recarregarUsuario } = useUsuarioLogado();

  // Backend: dados do ativo + posição do usuário nele (se houver)
  const detalhe = useRequisicao(async () => {
    const [ativo, posicoes] = await Promise.all([obterAtivo(ticker), listarPosicoes(usuario.id)]);
    return { ativo, posicao: posicoes.find((p) => p.ativo.ticker === ativo.ticker) ?? null };
  }, [ticker, usuario.id]);

  // API externa: cotação em tempo real
  const ativo = detalhe.dados?.ativo;
  const cotacao = useRequisicao(() => (ativo ? buscarCotacao(ativo) : Promise.resolve(null)), [ativo?.ticker]);

  if (detalhe.carregando && !detalhe.dados) return <LoadingState mensagem={`Carregando ${ticker}…`} />;
  if (detalhe.erro || !detalhe.dados || !ativo) {
    return (
      <StackScreen>
        <ErrorState mensagem={detalhe.erro ?? 'Ativo não encontrado.'} onTentarNovamente={detalhe.recarregar} />
      </StackScreen>
    );
  }

  return (
    <StackScreen disclaimer>
      <View style={styles.linha}>
        <Pill label={ROTULO_TIPO[ativo.tipo]} tone="xpSolid" caps />
        <Pill label={ROTULO_RISCO[ativo.risco]} tone={ativo.risco === 'alto' ? 'neutral' : 'sunken'} caps icon="speed" />
      </View>
      <AppText variant="headlineLg" accessibilityRole="header">
        {ativo.nome}
      </AppText>

      <Card tone="raised" padding="lg" style={styles.secao}>
        <AppText variant="labelCaps" color="textMuted">
          Cotação agora
        </AppText>
        {cotacao.carregando && !cotacao.dados ? (
          <LoadingState compacto mensagem="Consultando cotação…" />
        ) : cotacao.erro ? (
          <ErrorState mensagem={cotacao.erro} onTentarNovamente={cotacao.recarregar} />
        ) : (
          cotacao.dados && (
            <>
              <AppText variant="displayHero" tabular adjustsFontSizeToFit numberOfLines={1}>
                {formatarMoeda(cotacao.dados.preco)}
              </AppText>
              <View style={styles.linha}>
                <Pill
                  label={`${formatarPercentual(cotacao.dados.variacaoDia)} hoje`}
                  tone={cotacao.dados.variacaoDia >= 0 ? 'positive' : 'neutral'}
                  icon={cotacao.dados.variacaoDia >= 0 ? 'trending-up' : 'trending-down'}
                />
                <AppText variant="bodySm" color="textMuted">
                  Fonte: {cotacao.dados.fonte} • {formatarData(cotacao.dados.atualizadoEm)}
                </AppText>
              </View>
            </>
          )
        )}
      </Card>

      <Card style={styles.secao}>
        <View style={styles.linha}>
          <Icon name="help-outline" size={20} color="data" />
          <AppText variant="titleLg">O que isso significa?</AppText>
        </View>
        <AppText variant="bodyLg">{ativo.descricao}</AppText>
      </Card>

      <FormPosicao
        key={detalhe.dados.posicao?.id ?? 'nova'}
        ticker={ativo.ticker}
        usuarioId={usuario.id}
        posicao={detalhe.dados.posicao}
        precoSugerido={cotacao.dados?.preco}
        aoSalvar={async () => {
          detalhe.recarregar();
          await recarregarUsuario();
        }}
        aoRemover={async () => {
          await recarregarUsuario();
          navigation.goBack();
        }}
      />
    </StackScreen>
  );
}

type FormPosicaoProps = {
  ticker: string;
  usuarioId: number;
  posicao: Posicao | null;
  precoSugerido?: number;
  aoSalvar: () => Promise<void>;
  aoRemover: () => Promise<void>;
};

/** Formulário com validação: cria (POST), altera (PATCH) ou remove (DELETE) a posição. */
function FormPosicao({ ticker, usuarioId, posicao, precoSugerido, aoSalvar, aoRemover }: FormPosicaoProps) {
  const [quantidade, setQuantidade] = useState(posicao ? String(posicao.quantidade).replace('.', ',') : '');
  const [preco, setPreco] = useState(posicao ? numeroParaCampo(posicao.precoMedio) : '');
  const [erros, setErros] = useState<Erros>({});
  const [erroGeral, setErroGeral] = useState<string | null>(null);
  const [salvando, setSalvando] = useState(false);

  // Preenche o preço com a cotação real assim que ela chega (só em compra nova, uma vez)
  const preencheu = useRef(false);
  useEffect(() => {
    if (posicao || !precoSugerido || preencheu.current) return;
    preencheu.current = true;
    setPreco((atual) => atual || numeroParaCampo(precoSugerido));
  }, [posicao, precoSugerido]);

  const qtd = lerNumero(quantidade);
  const valorPreco = lerNumero(preco);
  const total = qtd > 0 && valorPreco > 0 ? qtd * valorPreco : null;

  async function salvar() {
    const novosErros: Erros = {};
    if (!(qtd > 0)) novosErros.quantidade = 'Informe uma quantidade maior que zero (ex.: 10 ou 0,5).';
    if (!(valorPreco > 0)) novosErros.preco = 'Informe um preço maior que zero (ex.: 35,50).';
    setErros(novosErros);
    setErroGeral(null);
    if (Object.keys(novosErros).length) return;

    setSalvando(true);
    try {
      if (posicao) {
        await atualizarPosicao(posicao.id, { quantidade: qtd, precoMedio: valorPreco });
        avisar('Posição atualizada', `${ticker}: ${formatarNumero(qtd)} unidade(s) a ${formatarMoeda(valorPreco)}.`);
      } else {
        await criarPosicao(usuarioId, { ticker, quantidade: qtd, precoMedio: valorPreco });
        avisar('Compra simulada registrada', `${formatarNumero(qtd)} × ${ticker} entrou na sua carteira.`);
      }
      await aoSalvar();
    } catch (e) {
      setErroGeral(mensagemDeErro(e));
    } finally {
      setSalvando(false);
    }
  }

  async function remover() {
    if (!posicao) return;
    const ok = await confirmar('Remover da carteira', `Vender (simulado) todas as unidades de ${ticker}?`, 'Remover');
    if (!ok) return;
    setSalvando(true);
    try {
      await excluirPosicao(posicao.id);
      await aoRemover();
    } catch (e) {
      setErroGeral(mensagemDeErro(e));
      setSalvando(false);
    }
  }

  return (
    <Card tone="raised" padding="lg" style={styles.secao}>
      <AppText variant="labelCaps" color="xpText">
        {posicao ? 'Sua posição' : 'Praticar compra no simulador'}
      </AppText>
      <AppText variant="bodySm" color="textMuted">
        {posicao
          ? `Você tem ${formatarNumero(posicao.quantidade)} unidade(s) a ${formatarMoeda(posicao.precoMedio)}. Ajuste se comprou mais ou vendeu parte.`
          : 'Dinheiro de mentira, cotação de verdade. O preço já vem com a cotação atual.'}
      </AppText>
      <TextField
        label="Quantidade"
        placeholder="Ex.: 10"
        value={quantidade}
        onChangeText={setQuantidade}
        erro={erros.quantidade}
        keyboardType="decimal-pad"
        icone="tag"
      />
      <TextField
        label="Preço por unidade (R$)"
        placeholder="Ex.: 35,50"
        value={preco}
        onChangeText={setPreco}
        erro={erros.preco}
        keyboardType="decimal-pad"
        icone="attach-money"
      />
      {total !== null && (
        <AppText color="textMuted">
          Total: <AppText variant="labelLg">{formatarMoeda(total)}</AppText>
        </AppText>
      )}
      {erroGeral && <ErrorState mensagem={erroGeral} />}
      <Button
        label={salvando ? 'Salvando…' : posicao ? 'Salvar alterações' : 'Registrar compra simulada'}
        icon={posicao ? 'save' : 'shopping-cart'}
        onPress={salvar}
        disabled={salvando}
        fullWidth
      />
      {posicao && (
        <Button label="Remover da carteira" variant="ghost" icon="delete-outline" onPress={remover} disabled={salvando} fullWidth />
      )}
    </Card>
  );
}

const styles = StyleSheet.create({
  linha: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, flexWrap: 'wrap' },
  secao: { gap: spacing.md },
});
