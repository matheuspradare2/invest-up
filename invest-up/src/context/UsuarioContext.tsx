import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

import { carregarApiUrl, salvarApiUrl } from '@/config';
import { ApiError, mensagemDeErro, testarConexao } from '@/services/api';
import { descobrirServidor } from '@/services/descoberta';
import { obterUsuario } from '@/services/investUp';
import type { UsuarioDetalhado } from '@/services/types';

/** No aparelho guardamos só o id; os dados do usuário vêm sempre do backend. */
const CHAVE_ID = 'investup:usuarioId';

type UsuarioContexto = {
  usuario: UsuarioDetalhado | null;
  carregando: boolean;
  /** Texto da tela de carregamento (muda quando o app está procurando o servidor). */
  mensagemCarregando: string;
  erro: string | null;
  entrar: (usuario: UsuarioDetalhado) => Promise<void>;
  sair: () => Promise<void>;
  /** Busca o usuário de novo no backend (XP, estatísticas). */
  recarregar: () => Promise<void>;
  tentarNovamente: () => void;
};

const Contexto = createContext<UsuarioContexto | null>(null);

export function UsuarioProvider({ children }: { children: ReactNode }) {
  const [usuario, setUsuario] = useState<UsuarioDetalhado | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);
  const [mensagemCarregando, setMensagemCarregando] = useState('Conectando ao Invest Up…');
  const [tentativa, setTentativa] = useState(0);

  useEffect(() => {
    /** Garante um backend acessível: tenta o endereço salvo e, se falhar, procura na rede local. */
    async function garantirServidor() {
      const atual = await carregarApiUrl();
      try {
        await testarConexao(atual);
        return;
      } catch {
        setMensagemCarregando('Procurando o servidor na rede…');
      }
      const achado = await descobrirServidor();
      if (!achado) {
        throw new ApiError(0, 'Não encontrei o backend na rede. Confira se ele está rodando no computador e se o celular está na mesma Wi-Fi, ou informe o endereço abaixo.');
      }
      if (achado !== atual) await salvarApiUrl(achado);
    }

    async function restaurarSessao() {
      setCarregando(true);
      setErro(null);
      setMensagemCarregando('Conectando ao Invest Up…');
      try {
        await garantirServidor();
        const id = await AsyncStorage.getItem(CHAVE_ID);
        if (id) setUsuario(await obterUsuario(Number(id)));
      } catch (e) {
        if (e instanceof ApiError && e.status === 404) {
          await AsyncStorage.removeItem(CHAVE_ID); // conta excluída em outro aparelho
        } else {
          setErro(mensagemDeErro(e));
        }
      } finally {
        setCarregando(false);
      }
    }
    restaurarSessao();
  }, [tentativa]);

  const entrar = useCallback(async (novo: UsuarioDetalhado) => {
    await AsyncStorage.setItem(CHAVE_ID, String(novo.id));
    setUsuario(novo);
  }, []);

  const sair = useCallback(async () => {
    await AsyncStorage.removeItem(CHAVE_ID);
    setUsuario(null);
  }, []);

  const recarregar = useCallback(async () => {
    if (!usuario) return;
    setUsuario(await obterUsuario(usuario.id));
  }, [usuario]);

  const valor = useMemo(
    () => ({
      usuario,
      carregando,
      mensagemCarregando,
      erro,
      entrar,
      sair,
      recarregar,
      tentarNovamente: () => setTentativa((t) => t + 1),
    }),
    [usuario, carregando, mensagemCarregando, erro, entrar, sair, recarregar],
  );

  return <Contexto.Provider value={valor}>{children}</Contexto.Provider>;
}

export function useUsuario() {
  const contexto = useContext(Contexto);
  if (!contexto) throw new Error('useUsuario precisa estar dentro de <UsuarioProvider>.');
  return contexto;
}

/** Para telas que só existem com alguém logado. */
export function useUsuarioLogado() {
  const { usuario, ...resto } = useUsuario();
  if (!usuario) throw new Error('Nenhum usuário logado.');
  return { usuario, ...resto };
}
