# Invest Up

Aplicativo mobile de educação financeira gamificada para jovens que querem aprender a investir sem arriscar dinheiro: trilha de lições curtas com quiz que vale XP, carteira simulada com cotações reais, indicadores do Banco Central e ranking da turma. Projeto da AV2 de Desenvolvimento Mobile (aplicativo full stack, em grupo).

> Simulação educacional. Não é recomendação de investimento.

## Como usar

O backend já está no ar num servidor na internet e o APK vem apontando para ele. Não precisa instalar nada no computador.

1. Baixe o `invest-up.apk` (enviado junto com o trabalho, ou gerado pelo GitHub Actions; ver [Gerar o APK](#gerar-o-apk)).
2. No celular Android, abra o arquivo e autorize "instalar apps de fontes desconhecidas".
3. Abra o app: ele já se conecta ao servidor, em qualquer rede (Wi-Fi ou 4G), e começa pelo cadastro.

Se o servidor estiver fora do ar, o app procura um backend na rede local sozinho e, se não achar, mostra a tela **Endereço do servidor** (plano B em [docs/CONECTAR-CELULAR.md](docs/CONECTAR-CELULAR.md)).

## O que o app faz

| Tela | O que tem |
|---|---|
| **Cadastro** | Nome, e-mail, objetivo, experiência e perfil de risco, com validação |
| **Entrar** | Volta a um cadastro existente pelo e-mail |
| **Início** | Nível e XP, progresso da trilha, próxima lição, Selic/CDI/IPCA do dia (Banco Central) |
| **Trilha** | 10 lições em lista, com busca e filtro por nível |
| **Lição** | Conteúdo, analogia do dia a dia e quiz que dá estrelas e XP |
| **Simulador** | Carteira simulada valorizada pelas cotações reais, divisão por tipo e "máquina do tempo" de juros compostos |
| **Explorar ativos** | Ações, FIIs, ETFs e cripto, com busca e filtro |
| **Detalhe do ativo** | Cotação real, explicação em linguagem simples e compra, edição e remoção na carteira |
| **Ranking** | Usuários por XP, com busca por nome |
| **Perfil** | Estatísticas, preferências, edição e exclusão da conta |
| **Servidor** | Troca do endereço do backend e busca automática na rede |

## Tecnologias

| Camada | Tecnologia |
|---|---|
| App | React Native (framework Expo, SDK 58), TypeScript, **React Navigation** (Stack + Bottom Tabs) |
| Backend | Node.js 22 + Express 5, API REST em JSON, chave de acesso opcional (`X-Api-Key`) |
| Banco | SQLite (módulo nativo `node:sqlite`), 5 tabelas relacionadas |
| APIs externas | Banco Central (Selic, CDI, IPCA), brapi.dev (cotações B3), AwesomeAPI (cripto) |
| Hospedagem | Servidor Debian do grupo, serviço do systemd, porta 3333 |
| Build e CI | GitHub Actions: APK (`expo prebuild` + Gradle) e verificações (testes, tipos, lint) |

Como as partes se ligam:

```
celular (APK) ──HTTP/JSON──▶ backend Express ──SQL──▶ SQLite
      │
      └──HTTPS──▶ Banco Central · brapi.dev · AwesomeAPI (dados reais)
```

## Documentação

| Documento | Conteúdo |
|---|---|
| [docs/REQUISITOS.md](docs/REQUISITOS.md) | Onde cada requisito do professor está atendido (útil na apresentação) |
| [docs/API.md](docs/API.md) | Endpoints, parâmetros, exemplos de requisição e resposta |
| [docs/ARQUITETURA.md](docs/ARQUITETURA.md) | Diagrama de arquitetura, modelo do banco e navegação |
| [docs/DEPLOY.md](docs/DEPLOY.md) | Como o backend roda no servidor, atualização, chave de acesso, backup |
| [docs/PARTICIPACAO.md](docs/PARTICIPACAO.md) | Relatório de participação do grupo (resumo) |
| [docs/Relatorio-de-participacao.docx](docs/Relatorio-de-participacao.docx) | Relatório de participação detalhado, em Word |
| [docs/PRD.md](docs/PRD.md) | Especificação do produto |
| [docs/referencia-stitch/](docs/referencia-stitch) | Protótipo visual e design system *Kinetic Obsidian* |
| [docs/requisitos-av2-mobile.pdf](docs/requisitos-av2-mobile.pdf) | Documento da atividade |

## Equipe

| Nome | GitHub |
|---|---|
| Arthur Nobre Lins Nascimento | [@Arthurnobre07](https://github.com/Arthurnobre07) |
| Daniel Silva Borges | [@danbrsb](https://github.com/danbrsb) |
| Levi Lael Holland da Silva | [@hollandslevi83-cmyk](https://github.com/hollandslevi83-cmyk) |
| Matheus Alexandre Gomes Pereira | [@matheuspradare2](https://github.com/matheuspradare2) |
| Walter Jatobá Santos | [@Waltinho082](https://github.com/Waltinho082) |

## Gerar o APK

O APK é compilado no GitHub Actions; não precisa de Android Studio nem de conta em outro serviço.

1. No GitHub, abra **Actions** › **APK Android** › **Run workflow** › **Run workflow**.
2. Espere uns 10–15 minutos. O resultado fica em **Artifacts** (`invest-up-apk`), no fim da página do build; vem num `.zip`, extraia o `.apk`.
3. Para publicar uma versão em **Releases**: `git tag v1.0.0 && git push origin v1.0.0`. O workflow anexa o APK à release.

O endereço do servidor e a chave de acesso não ficam no repositório: são *secrets* do GitHub Actions (`EXPO_PUBLIC_API_URL` e `EXPO_PUBLIC_API_KEY`, em Settings › Secrets and variables › Actions), injetados só na hora do build. O workflow ([`.github/workflows/apk.yml`](.github/workflows/apk.yml)) gera o projeto Android nativo com `expo prebuild` e compila com o Gradle; o [`ci.yml`](.github/workflows/ci.yml) roda os testes do backend e as checagens do app a cada push.

Para compilar no próprio PC é preciso Android Studio (SDK) e JDK 17: `cd invest-up && npx expo prebuild --platform android && cd android && ./gradlew assembleRelease`. O APK sai em `android/app/build/outputs/apk/release/`.

## Desenvolvimento

Só para mexer no código. Pré-requisito: **Node.js 22.13 ou mais novo** (`node -v`).

**Backend** (cria o banco e os dados iniciais sozinho na primeira vez):

```bash
cd backend
npm install
npm start
```

Deve aparecer `Invest Up API rodando em http://localhost:3333/api`. Teste em http://localhost:3333/api/saude.

**App** (precisa do **Expo Go** no celular, na mesma Wi-Fi do computador, ou de um emulador):

```bash
cd invest-up
npm install
npx expo start
```

Leia o QR code com o Expo Go. Para abrir no navegador, aperte `w`. Nesse modo o app usa o backend do próprio computador; para usar o servidor da internet, copie `invest-up/.env.example` para `invest-up/.env` e preencha `EXPO_PUBLIC_API_URL` e `EXPO_PUBLIC_API_KEY` com o endereço e a chave do servidor (peça ao Matheus).

**Cotações de FIIs e ETFs:** sem token, a brapi.dev só libera PETR4, VALE3, ITUB4 e MGLU3. Um token gratuito de [brapi.dev](https://brapi.dev) em `EXPO_PUBLIC_BRAPI_TOKEN` (no `.env` e, para o APK, como secret `EXPO_PUBLIC_BRAPI_TOKEN`) libera os demais.

| Onde | Comando | O que faz |
|---|---|---|
| `backend/` | `npm run dev` | Sobe a API e reinicia a cada alteração |
| `backend/` | `npm test` | Testes de ponta a ponta da API (banco temporário) |
| `backend/` | `npm run db:reset` | Apaga e recria o banco local com os dados iniciais |
| `invest-up/` | `npx tsc --noEmit` | Checagem de tipos |
| `invest-up/` | `npx eslint .` | Lint |

## Estrutura do repositório

```
backend/             API REST (Express + SQLite)
  database/          schema.sql (tabelas) e seed.sql (dados iniciais)
  deploy/            serviço do systemd e scripts de instalação/atualização
  src/routes/        usuarios, licoes/progresso, ativos, posicoes
  test/              testes da API
invest-up/           App React Native
  src/navigation/    Stack + Bottom Tabs (React Navigation)
  src/screens/       telas
  src/components/    componentes reutilizáveis e design system
  src/services/      chamadas ao backend, às APIs externas e busca do servidor
docs/                documentação, PRD, protótipo e PDF da atividade
.github/workflows/   APK e verificações no GitHub Actions
```

## Protótipo (Google Stitch)

O visual do app partiu de um protótipo gerado no [Google Stitch](https://stitch.withgoogle.com). O export (HTML e imagem de cada tela, mais o design system *Kinetic Obsidian*) está em [`docs/referencia-stitch/`](docs/referencia-stitch). Prompt usado:

> Design a mobile app called "Invest Up" that teaches young people (ages 18-30) how to invest from scratch: stocks, crypto, real estate funds (REITs / Brazilian FIIs), fixed income and ETFs. Tone: friendly, fun and trustworthy, like Duolingo meets a modern fintech. Visual style: dark mode first, vibrant neon green and electric purple accents, rounded cards, bold typography, playful 3D icons and micro-illustrations, gamified elements. Screens: 1) Onboarding with a short quiz about goals, risk profile and experience level. 2) Home dashboard with daily streak, XP, level, progress ring and the next recommended lesson. 3) Learning path map with modules (Basics, Fixed Income, Stocks, Real Estate Funds, Crypto, Diversification) shown as unlockable levels. 4) Bite-sized lesson screen with swipeable cards, simple charts and a quick quiz at the end. 5) Investment simulator with virtual money (no real money), where users build a practice portfolio and see compound interest and risk vs. return over time. 6) Asset detail screen explaining a crypto or real estate fund in plain language, with key indicators and a 'What does this mean?' tooltip. 7) Community and leaderboard with friends, challenges and badges. 8) Profile with achievements, certificates and settings. Include a bottom navigation bar (Home, Learn, Simulator, Community, Profile), clear educational disclaimers stating it is not financial advice, and accessible contrast and touch targets.

## Andamento

- [x] Design system e navegação (React Navigation)
- [x] Backend com CRUD, validação e testes
- [x] Banco SQLite com 5 tabelas relacionadas
- [x] Telas ligadas ao backend, com carregamento e tratamento de erros
- [x] APIs externas (Banco Central, brapi.dev, AwesomeAPI)
- [x] Documentação da API, diagrama e checklist dos requisitos
- [x] Backend hospedado em servidor na internet, com chave de acesso
- [x] APK gerado no GitHub Actions, já apontando para o servidor
- [x] Vídeo de apresentação
- [x] Relatório de participação
