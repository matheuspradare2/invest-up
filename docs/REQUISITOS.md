# Checklist dos requisitos — AV2 Desenvolvimento Mobile

Onde cada requisito do [documento do professor](requisitos-av2-mobile.pdf) está atendido. Use na apresentação.

## 3.1 Frontend — React Native

| Requisito | Onde |
|---|---|
| Mínimo 6 telas funcionais | 11 telas em `invest-up/src/screens/`: Onboarding, Entrar, Início, Trilha, Lição, Simulador, Explorar ativos, Detalhe do ativo, Ranking, Perfil, Editar perfil (+ Servidor e Design system) |
| Interface para celular | Design system *Kinetic Obsidian* (`src/theme/`), alvos de toque ≥ 48 px, área segura, teclado não cobre formulários |
| Componentização e reutilização | `src/components/ui/` (Button, Card, TextField, OptionCard, FilterChips, StatTile, Pill, estados de carregamento/erro…) e `PerfilForm` usado no cadastro e na edição |
| `useState` e `useEffect` | `hooks/useRequisicao.ts`, `context/UsuarioContext.tsx`, formulários, `AtivoScreen` (preenche o preço com a cotação) |
| `FlatList` | `TrilhaScreen`, `SimuladorScreen`, `AtivosScreen`, `ComunidadeScreen` |
| Formulários com validação | `PerfilForm` (nome, e-mail, escolhas), `EntrarScreen` (e-mail), `AtivoScreen` (quantidade e preço); erros por campo, inclusive os devolvidos pelo backend |
| Tratamento de erros e carregamento | `LoadingState`, `ErrorState` com "Tentar novamente", `EmptyState`; tempo limite de 10 s nas requisições |
| Comunicação com o backend | `src/services/investUp.ts` |
| `fetch` | `src/services/api.ts` (backend) e `src/services/externas.ts` (APIs públicas) |

## 3.2 Navegação — React Navigation

| Requisito | Onde |
|---|---|
| Stack Navigation | `src/navigation/RootNavigator.tsx` (`createNativeStackNavigator`) |
| Bottom Tab Navigation | `src/navigation/AbasNavigator.tsx` (`createBottomTabNavigator` com barra customizada) |
| Passagem de parâmetros | `Licao { licaoId, titulo }`, `Ativo { ticker }`, `Ativos { tipo? }`, tipados em `navigation/types.ts` |

## 3.3 API externa

| Requisito | Onde |
|---|---|
| Dados reais ligados ao tema | Banco Central (Selic, CDI, IPCA), brapi.dev (cotações B3), AwesomeAPI (cripto) |
| Requisição + exibição + erro | `IndicadoresCard` (Início), `MaquinaDoTempo` (Simulador), cotação em `AtivoScreen` e valor atual da carteira |

## 3.4 Backend próprio

| Requisito | Onde |
|---|---|
| API REST | `backend/src/app.js` e `backend/src/routes/` — ver [API.md](API.md) |
| GET, POST, PUT/PATCH, DELETE | Todos usados: `PUT /usuarios/:id`, `PATCH /posicoes/:id`, `DELETE` em usuários, posições e progresso |
| JSON | `express.json()` na entrada, `res.json()` na saída |
| CRUD | Usuários e posições completos; progresso com cadastro/consulta/exclusão |
| Banco de dados | `backend/src/db.js` (SQLite) |
| Validações e erros | `backend/src/validacao.js`, `backend/src/erros.js` |
| Status HTTP adequados | 200, 201, 204, 400, 404, 409, 500 |

## 3.5 Banco de dados

| Requisito | Onde |
|---|---|
| Persistência | SQLite em arquivo no servidor (`/var/lib/investup/investup.db`; em desenvolvimento, `backend/data/investup.db`) |
| ≥ 3 entidades | 5 tabelas: usuarios, ativos, posicoes, licoes, progresso |
| Estrutura e relacionamentos | [`schema.sql`](../backend/database/schema.sql) e diagrama em [ARQUITETURA.md](ARQUITETURA.md) |
| Sem dados fixos no app | O app só guarda o id do usuário; tudo vem da API |

## 4. Funcionalidades mínimas

| RF | Como demonstrar |
|---|---|
| RF01 Cadastro | Criar conta no onboarding; registrar compra simulada no detalhe do ativo |
| RF02 Consulta | Trilha, carteira, catálogo de ativos, ranking, perfil |
| RF03 Atualização | Editar perfil (PUT); alterar quantidade/preço da posição (PATCH) |
| RF04 Exclusão | Remover ativo da carteira; refazer lição; excluir conta |
| RF05 Pesquisa/filtro | Busca + filtro por nível na Trilha; busca + filtro por tipo em Explorar ativos; busca no Ranking |
| RF06 Integração externa | Indicadores do Banco Central; cotações brapi.dev e AwesomeAPI |
| RF07 Navegação | Abas + pilha com parâmetros |
| RF08 Persistência | Fechar o app e reabrir (continua logado e com os dados); os dados ficam no banco do servidor e sobrevivem ao reinício do serviço |
| RF09 Erros | Ativar o modo avião e atualizar o Ranking: aparece a mensagem e o botão "Tentar novamente"; enviar formulário vazio |

## 6. Entregáveis

| Entregável | Situação |
|---|---|
| Código-fonte (app e backend) | ✅ `invest-up/` e `backend/` |
| Banco de dados (script/instruções) | ✅ `backend/database/schema.sql` e `seed.sql`; criação automática ao subir o backend |
| Documentação da API | ✅ [API.md](API.md) |
| README | ✅ [README.md](../README.md) |
| Diagrama de arquitetura | ✅ [ARQUITETURA.md](ARQUITETURA.md) |
| Vídeo do app funcionando | ✅ Gravado pelo Levi e enviado com o trabalho |
| Relatório de participação | ✅ [PARTICIPACAO.md](PARTICIPACAO.md) e [Relatorio-de-participacao.docx](Relatorio-de-participacao.docx) |
