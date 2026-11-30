import { useFocusEffect } from '@react-navigation/native';
import { useCallback, useEffect, useRef, useState, type DependencyList } from 'react';

import { mensagemDeErro } from '@/services/api';

type Estado<T> = { chave: string | null; dados: T | null; erro: string | null };

/**
 * Busca dados com useState + useEffect e expõe carregando / erro / recarregar.
 * - `deps`: quando mudam, a busca é refeita (ex.: filtro, texto de busca).
 * - Recarrega sozinho quando a tela volta a ficar em foco (ex.: depois de editar algo).
 * - Enquanto recarrega, mantém os dados anteriores na tela.
 */
export function useRequisicao<T>(buscar: () => Promise<T>, deps: DependencyList) {
  const [versao, setVersao] = useState(0);
  const [estado, setEstado] = useState<Estado<T>>({ chave: null, dados: null, erro: null });

  // Identifica a requisição atual; "carregando" = ainda não chegou resposta para esta chave
  const chave = [...deps, versao].map(String).join('|');

  useEffect(() => {
    let ativo = true;
    buscar()
      .then((dados) => ativo && setEstado({ chave, dados, erro: null }))
      .catch((e) => ativo && setEstado((anterior) => ({ chave, dados: anterior.dados, erro: mensagemDeErro(e) })));
    return () => {
      ativo = false;
    };
    // `buscar` muda a cada render; quem decide quando refazer a busca é a `chave`.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chave]);

  const recarregar = useCallback(() => setVersao((v) => v + 1), []);

  const primeiroFoco = useRef(true);
  useFocusEffect(
    useCallback(() => {
      if (primeiroFoco.current) {
        primeiroFoco.current = false;
        return;
      }
      recarregar();
    }, [recarregar]),
  );

  const respondida = estado.chave === chave;
  return {
    dados: estado.dados,
    carregando: !respondida,
    erro: respondida ? estado.erro : null,
    recarregar,
  };
}

/** Atrasa um valor (ex.: texto de busca) para não disparar uma requisição a cada tecla. */
export function useDebounce<T>(valor: T, atrasoMs = 350) {
  const [atrasado, setAtrasado] = useState(valor);
  useEffect(() => {
    const timer = setTimeout(() => setAtrasado(valor), atrasoMs);
    return () => clearTimeout(timer);
  }, [valor, atrasoMs]);
  return atrasado;
}
