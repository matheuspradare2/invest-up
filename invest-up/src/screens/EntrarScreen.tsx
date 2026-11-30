import { useState } from 'react';

import { StackScreen } from '@/components/navigation/StackScreen';
import { AppText, Button, ErrorState, TextField } from '@/components/ui';
import { useUsuario } from '@/context/UsuarioContext';
import { mensagemDeErro } from '@/services/api';
import { buscarUsuarioPorEmail, obterUsuario } from '@/services/investUp';

/** Entrar com um cadastro existente (projeto acadêmico: sem senha, só o e-mail). */
export function EntrarScreen() {
  const { entrar } = useUsuario();
  const [email, setEmail] = useState('');
  const [erroCampo, setErroCampo] = useState<string | null>(null);
  const [erro, setErro] = useState<string | null>(null);
  const [carregando, setCarregando] = useState(false);

  async function continuar() {
    setErro(null);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErroCampo('Informe um e-mail válido.');
      return;
    }
    setErroCampo(null);
    setCarregando(true);
    try {
      const [encontrado] = await buscarUsuarioPorEmail(email.trim());
      if (!encontrado) {
        setErroCampo('Nenhum cadastro com este e-mail.');
        return;
      }
      await entrar(await obterUsuario(encontrado.id));
    } catch (e) {
      setErro(mensagemDeErro(e));
    } finally {
      setCarregando(false);
    }
  }

  return (
    <StackScreen>
      <AppText variant="headlineLg">Bem-vindo(a) de volta</AppText>
      <AppText color="textMuted">Digite o e-mail usado no cadastro para continuar de onde parou.</AppText>
      <TextField
        label="E-mail"
        placeholder="voce@exemplo.com"
        value={email}
        onChangeText={setEmail}
        erro={erroCampo}
        icone="alternate-email"
        keyboardType="email-address"
        autoCapitalize="none"
        autoComplete="email"
        onSubmitEditing={continuar}
        returnKeyType="go"
      />
      {erro && <ErrorState mensagem={erro} onTentarNovamente={continuar} />}
      <Button label={carregando ? 'Entrando…' : 'Entrar'} icon="login" onPress={continuar} disabled={carregando} fullWidth />
    </StackScreen>
  );
}
