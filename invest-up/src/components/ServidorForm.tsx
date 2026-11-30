import { useState } from 'react';
import { Platform, StyleSheet, View } from 'react-native';

import { AppText, Button, Card, ErrorState, Icon, TextField } from '@/components/ui';
import { API_URL_PADRAO, normalizarApiUrl, obterApiUrl, restaurarApiUrlPadrao, salvarApiUrl } from '@/config';
import { mensagemDeErro, testarConexao } from '@/services/api';
import { descobrirServidor, type ProgressoBusca } from '@/services/descoberta';
import { spacing } from '@/theme';

type Status =
  | { tipo: 'ocioso' }
  | { tipo: 'testando' }
  | { tipo: 'buscando'; progresso: ProgressoBusca | null }
  | { tipo: 'ok'; url: string }
  | { tipo: 'erro'; mensagem: string };

/**
 * Troca o endereço do backend sem gerar outro APK.
 * Útil na rede local: o IP do computador muda de uma Wi-Fi para outra.
 */
export function ServidorForm({ onSalvo }: { onSalvo?: () => void }) {
  const [texto, setTexto] = useState(obterApiUrl());
  const [status, setStatus] = useState<Status>({ tipo: 'ocioso' });
  const [erroCampo, setErroCampo] = useState<string | null>(null);

  async function testar(salvar: boolean) {
    if (!texto.trim()) {
      setErroCampo('Informe o IP do computador, ex.: 192.168.0.10');
      return;
    }
    setErroCampo(null);
    const url = normalizarApiUrl(texto);
    setTexto(url);
    setStatus({ tipo: 'testando' });
    try {
      await testarConexao(url);
      if (salvar) {
        await salvarApiUrl(url);
        onSalvo?.();
      }
      setStatus({ tipo: 'ok', url });
    } catch (e) {
      setStatus({ tipo: 'erro', mensagem: mensagemDeErro(e) });
    }
  }

  /** Varre a faixa de IPs do celular atrás de um backend do Invest Up. */
  async function procurar() {
    setErroCampo(null);
    setStatus({ tipo: 'buscando', progresso: null });
    try {
      const achado = await descobrirServidor((progresso) => setStatus({ tipo: 'buscando', progresso }));
      if (!achado) {
        setStatus({
          tipo: 'erro',
          mensagem:
            'Nenhum servidor do Invest Up respondeu na rede. Confira se o backend está rodando no computador (npm start), se o celular está na mesma Wi-Fi e se o firewall liberou o Node.js.',
        });
        return;
      }
      await salvarApiUrl(achado);
      setTexto(achado);
      setStatus({ tipo: 'ok', url: achado });
      onSalvo?.();
    } catch (e) {
      setStatus({ tipo: 'erro', mensagem: mensagemDeErro(e) });
    }
  }

  async function usarPadrao() {
    await restaurarApiUrlPadrao();
    setTexto(API_URL_PADRAO);
    setStatus({ tipo: 'ocioso' });
    onSalvo?.();
  }

  const ocupado = status.tipo === 'testando' || status.tipo === 'buscando';
  const rotuloBusca =
    status.tipo === 'buscando'
      ? status.progresso
        ? `Procurando… ${status.progresso.testados}/${status.progresso.total}`
        : 'Procurando…'
      : 'Procurar servidor na rede';

  return (
    <View style={styles.form}>
      {Platform.OS !== 'web' && (
        <>
          <AppText variant="bodySm" color="textMuted">
            Com o backend rodando no computador e o celular na mesma Wi-Fi, o app consegue achar o servidor sozinho.
          </AppText>
          <Button label={rotuloBusca} icon="radar" onPress={procurar} disabled={ocupado} fullWidth />
          <AppText variant="labelCaps" color="textMuted" align="center">
            ou informe o endereço
          </AppText>
        </>
      )}

      <TextField
        label="Endereço do backend"
        placeholder="192.168.0.10"
        value={texto}
        onChangeText={(t) => {
          setTexto(t);
          setStatus({ tipo: 'ocioso' });
        }}
        erro={erroCampo}
        dica="Basta o IP do computador que roda o backend; a porta 3333 e o /api são completados sozinhos."
        icone="dns"
        autoCapitalize="none"
        autoCorrect={false}
        keyboardType="url"
      />

      {status.tipo === 'ok' && (
        <Card tone="sunken" style={styles.ok} accessibilityLiveRegion="polite">
          <Icon name="check-circle" size={20} color="positive" />
          <AppText variant="bodySm" style={styles.flex}>
            Conectado ao backend em {status.url}
          </AppText>
        </Card>
      )}
      {status.tipo === 'erro' && <ErrorState mensagem={status.mensagem} />}

      <Button
        label={status.tipo === 'testando' ? 'Testando…' : 'Salvar e conectar'}
        icon="wifi"
        variant={Platform.OS === 'web' ? 'primary' : 'secondary'}
        onPress={() => testar(true)}
        disabled={ocupado}
        fullWidth
      />
      <Button label="Só testar" variant="ghost" icon="network-check" onPress={() => testar(false)} disabled={ocupado} fullWidth />
      <Button label="Voltar ao endereço padrão" variant="ghost" icon="restart-alt" onPress={usarPadrao} disabled={ocupado} fullWidth />
      <AppText variant="bodySm" color="textMuted" align="center">
        Padrão deste app: {API_URL_PADRAO}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  form: { gap: spacing.md },
  ok: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  flex: { flex: 1 },
});
