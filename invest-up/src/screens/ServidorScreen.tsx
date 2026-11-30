import { ServidorForm } from '@/components/ServidorForm';
import { StackScreen } from '@/components/navigation/StackScreen';
import { AppText } from '@/components/ui';
import { useUsuario } from '@/context/UsuarioContext';
import type { StackScreenProps } from '@/navigation/types';

/** Configuração do endereço do backend (rede local). */
export function ServidorScreen({ navigation }: StackScreenProps<'Servidor'>) {
  const { tentarNovamente } = useUsuario();

  return (
    <StackScreen>
      <AppText color="textMuted">
        O app conversa com o backend que roda no computador. Celular e computador precisam estar na mesma rede Wi-Fi. No
        computador, descubra o IP com o comando ipconfig (linha “Endereço IPv4” da Wi-Fi).
      </AppText>
      <ServidorForm
        onSalvo={() => {
          tentarNovamente();
          navigation.goBack();
        }}
      />
    </StackScreen>
  );
}
