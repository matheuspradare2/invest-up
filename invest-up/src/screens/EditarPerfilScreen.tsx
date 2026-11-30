import { PerfilForm } from '@/components/PerfilForm';
import { StackScreen } from '@/components/navigation/StackScreen';
import { AppText } from '@/components/ui';
import { useUsuarioLogado } from '@/context/UsuarioContext';
import type { StackScreenProps } from '@/navigation/types';
import { atualizarUsuario } from '@/services/investUp';
import { avisar } from '@/utils/confirmar';

/** Tela 10 — Editar perfil (RF03): mesmo formulário do cadastro, enviado com PUT. */
export function EditarPerfilScreen({ navigation }: StackScreenProps<'EditarPerfil'>) {
  const { usuario, entrar } = useUsuarioLogado();

  return (
    <StackScreen>
      <AppText color="textMuted">Mudou de objetivo ou de perfil? Atualize aqui e a trilha continua de onde parou.</AppText>
      <PerfilForm
        valoresIniciais={usuario}
        textoBotao="Salvar alterações"
        onEnviar={async (dados) => {
          await entrar(await atualizarUsuario(usuario.id, dados));
          avisar('Perfil atualizado', 'Suas alterações foram salvas.');
          navigation.goBack();
        }}
      />
    </StackScreen>
  );
}
