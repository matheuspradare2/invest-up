/** Níveis por XP acumulado (cada nível pede 150 XP). */
const XP_POR_NIVEL = 150;

const TITULOS = [
  'Curioso Financeiro',
  'Poupador Atento',
  'Investidor Aprendiz',
  'Poupador Esperto',
  'Piloto de Carteira',
  'Estrategista',
  'Mestre dos Juros',
];

export function calcularNivel(xp: number) {
  const nivel = Math.floor(xp / XP_POR_NIVEL) + 1;
  const titulo = TITULOS[Math.min(nivel - 1, TITULOS.length - 1)];
  const proximoTitulo = TITULOS[Math.min(nivel, TITULOS.length - 1)];
  const xpNoNivel = xp % XP_POR_NIVEL;
  return {
    nivel,
    titulo,
    proximoTitulo,
    xpNoNivel,
    xpDoNivel: XP_POR_NIVEL,
    faltam: XP_POR_NIVEL - xpNoNivel,
    progresso: xpNoNivel / XP_POR_NIVEL,
  };
}
