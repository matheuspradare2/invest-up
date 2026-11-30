import { useState, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText, Button, ErrorState, OptionCard, TextField } from '@/components/ui';
import { ApiError, mensagemDeErro } from '@/services/api';
import type { DadosUsuario, Experiencia, Objetivo, PerfilRisco } from '@/services/types';
import { spacing } from '@/theme';
import { EXPERIENCIAS, OBJETIVOS, PERFIS_RISCO } from '@/utils/rotulos';

type Erros = Partial<Record<keyof DadosUsuario, string>>;

const EMAIL_VALIDO = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Mesmas regras do backend, para avisar o usuário antes de enviar. */
function validar(dados: Partial<DadosUsuario>): Erros {
  const erros: Erros = {};
  const nome = dados.nome?.trim() ?? '';
  if (nome.length < 2 || nome.length > 60) erros.nome = 'Informe seu nome (2 a 60 letras).';
  if (!EMAIL_VALIDO.test(dados.email?.trim() ?? '')) erros.email = 'Informe um e-mail válido, como voce@exemplo.com.';
  if (!dados.objetivo) erros.objetivo = 'Escolha um objetivo.';
  if (!dados.experiencia) erros.experiencia = 'Escolha sua experiência.';
  if (!dados.perfilRisco) erros.perfilRisco = 'Escolha seu perfil de risco.';
  return erros;
}

type PerfilFormProps = {
  valoresIniciais?: Partial<DadosUsuario>;
  textoBotao: string;
  onEnviar: (dados: DadosUsuario) => Promise<void>;
};

/** Formulário de cadastro/edição do usuário, com validação no app e erros do backend. */
export function PerfilForm({ valoresIniciais = {}, textoBotao, onEnviar }: PerfilFormProps) {
  const [nome, setNome] = useState(valoresIniciais.nome ?? '');
  const [email, setEmail] = useState(valoresIniciais.email ?? '');
  const [objetivo, setObjetivo] = useState<Objetivo | undefined>(valoresIniciais.objetivo);
  const [experiencia, setExperiencia] = useState<Experiencia | undefined>(valoresIniciais.experiencia);
  const [perfilRisco, setPerfilRisco] = useState<PerfilRisco | undefined>(valoresIniciais.perfilRisco);

  const [erros, setErros] = useState<Erros>({});
  const [erroGeral, setErroGeral] = useState<string | null>(null);
  const [enviando, setEnviando] = useState(false);

  async function enviar() {
    const dados = { nome, email, objetivo, experiencia, perfilRisco };
    const novosErros = validar(dados);
    setErros(novosErros);
    setErroGeral(null);
    if (Object.keys(novosErros).length > 0) return;

    setEnviando(true);
    try {
      await onEnviar({ ...(dados as DadosUsuario), nome: nome.trim(), email: email.trim() });
    } catch (e) {
      if (e instanceof ApiError && e.detalhes) setErros(e.detalhes as Erros);
      setErroGeral(mensagemDeErro(e));
    } finally {
      setEnviando(false);
    }
  }

  return (
    <View style={styles.form}>
      <TextField
        label="Nome"
        placeholder="Como quer ser chamado(a)"
        value={nome}
        onChangeText={setNome}
        erro={erros.nome}
        icone="person-outline"
        autoComplete="name"
        maxLength={60}
      />
      <TextField
        label="E-mail"
        placeholder="voce@exemplo.com"
        value={email}
        onChangeText={setEmail}
        erro={erros.email}
        icone="alternate-email"
        keyboardType="email-address"
        autoCapitalize="none"
        autoComplete="email"
      />

      <Grupo titulo="Qual é o seu objetivo?" erro={erros.objetivo}>
        {OBJETIVOS.map((o) => (
          <OptionCard
            key={o.valor}
            rotulo={o.rotulo}
            descricao={o.descricao}
            icone={o.icone}
            selecionado={objetivo === o.valor}
            onPress={() => setObjetivo(o.valor)}
          />
        ))}
      </Grupo>

      <Grupo titulo="Quanto você já entende de investimentos?" erro={erros.experiencia}>
        {EXPERIENCIAS.map((o) => (
          <OptionCard
            key={o.valor}
            rotulo={o.rotulo}
            descricao={o.descricao}
            selecionado={experiencia === o.valor}
            onPress={() => setExperiencia(o.valor)}
          />
        ))}
      </Grupo>

      <Grupo titulo="Como você lida com risco?" erro={erros.perfilRisco}>
        {PERFIS_RISCO.map((o) => (
          <OptionCard
            key={o.valor}
            rotulo={o.rotulo}
            descricao={o.descricao}
            selecionado={perfilRisco === o.valor}
            onPress={() => setPerfilRisco(o.valor)}
          />
        ))}
      </Grupo>

      {erroGeral && <ErrorState mensagem={erroGeral} />}

      <Button label={enviando ? 'Salvando…' : textoBotao} icon="arrow-forward" onPress={enviar} disabled={enviando} fullWidth />
    </View>
  );
}

function Grupo({ titulo, erro, children }: { titulo: string; erro?: string; children: ReactNode }) {
  return (
    <View style={styles.grupo} accessibilityRole="radiogroup" accessibilityLabel={titulo}>
      <AppText variant="titleLg">{titulo}</AppText>
      {children}
      {erro && (
        <AppText variant="bodySm" color="negative">
          {erro}
        </AppText>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  form: { gap: spacing.lg },
  grupo: { gap: spacing.sm },
});
