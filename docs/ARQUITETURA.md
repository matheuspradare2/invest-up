# Arquitetura — Invest Up

## Visão geral

```mermaid
flowchart LR
    subgraph Celular["📱 App (React Native + Expo)"]
        UI["Telas<br/>React Navigation<br/>(Stack + Bottom Tabs)"]
        SVC["services/<br/>investUp.ts · externas.ts<br/>(fetch)"]
        AS[("AsyncStorage<br/>só o id do usuário")]
        UI --> SVC
        UI <--> AS
    end

    subgraph Servidor["🖥️ Backend próprio (Node.js + Express)"]
        API["API REST<br/>/api/usuarios · /licoes<br/>/ativos · /posicoes"]
        VAL["Validação +<br/>tratamento de erros"]
        API --> VAL
    end

    DB[("SQLite<br/>investup.db")]

    subgraph Externas["🌐 APIs externas (dados reais)"]
        BCB["Banco Central SGS<br/>Selic · CDI · IPCA"]
        BRAPI["brapi.dev<br/>cotações B3"]
        AWE["AwesomeAPI<br/>cotações cripto"]
    end

    SVC -- "HTTP/JSON<br/>GET POST PUT PATCH DELETE" --> API
    VAL -- "SQL (node:sqlite)" --> DB
    SVC -- "HTTPS GET" --> BCB
    SVC -- "HTTPS GET" --> BRAPI
    SVC -- "HTTPS GET" --> AWE
```

- **App → backend próprio:** tudo que é do usuário (cadastro, progresso, carteira) é lido e gravado pela API REST. O app não guarda dados de negócio localmente, só o `id` de quem está logado.
- **App → APIs externas:** dados de mercado reais (taxas e cotações) são consultados direto pelo app, com tempo limite de 10 s e mensagem de erro na tela.
- **Backend → banco:** SQLite em arquivo, com chaves estrangeiras e `CHECK`s. Os dados sobrevivem ao fechar o app e ao reiniciar o servidor (RF08).
- **Hospedagem:** o backend roda num servidor Debian como serviço do systemd, acessível pela internet na porta 3333 e protegido por chave de acesso (`X-Api-Key`). Detalhes em [DEPLOY.md](DEPLOY.md). O APK é compilado no GitHub Actions (`.github/workflows/apk.yml`).

## Banco de dados

Script completo: [`backend/database/schema.sql`](../backend/database/schema.sql) (tabelas) e [`seed.sql`](../backend/database/seed.sql) (carga inicial).

```mermaid
erDiagram
    USUARIOS ||--o{ POSICOES : "tem na carteira"
    ATIVOS ||--o{ POSICOES : "aparece em"
    USUARIOS ||--o{ PROGRESSO : "conclui"
    LICOES ||--o{ PROGRESSO : "é concluída em"

    USUARIOS {
        int id PK
        text nome
        text email UK
        text objetivo
        text perfil_risco
        text experiencia
        int xp
        text criado_em
        text atualizado_em
    }
    ATIVOS {
        int id PK
        text ticker UK
        text nome
        text tipo
        text risco
        text descricao
        text fonte_cotacao
        text codigo_cotacao
    }
    POSICOES {
        int id PK
        int usuario_id FK
        int ativo_id FK
        real quantidade
        real preco_medio
        text criado_em
        text atualizado_em
    }
    LICOES {
        int id PK
        int ordem UK
        text titulo
        text nivel
        text resumo
        text conteudo
        text analogia
        int duracao_min
        int xp
        text pergunta
        text opcoes
        int resposta_certa
    }
    PROGRESSO {
        int id PK
        int usuario_id FK
        int licao_id FK
        int estrelas
        int tentativas
        text concluida_em
    }
```

| Tabela | Papel | CRUD pelo app |
|---|---|---|
| `usuarios` | Perfil, objetivo, perfil de risco e XP | Cadastro, consulta, edição e exclusão |
| `ativos` | Catálogo do simulador e onde buscar a cotação | Consulta com filtro |
| `posicoes` | Carteira simulada (N:N entre usuários e ativos) | Cadastro, consulta, edição e exclusão |
| `licoes` | Conteúdo da trilha e do quiz | Consulta com filtro |
| `progresso` | Lições concluídas e estrelas (N:N entre usuários e lições) | Cadastro (quiz), consulta e exclusão (refazer) |

Regras no banco: e-mail único, um ativo por usuário na carteira (`UNIQUE (usuario_id, ativo_id)`), quantidade e preço > 0, exclusão de usuário apaga posições e progresso em cascata.

## Navegação

```mermaid
flowchart TD
    Root["Stack raiz"] -->|sem usuário| Onb["Onboarding (cadastro)"]
    Onb --> Ent["Entrar"]
    Root -->|com usuário| Abas["Bottom Tabs"]
    Abas --> Ini["Início"] & Tri["Trilha"] & Sim["Simulador"] & Com["Ranking"] & Per["Perfil"]
    Ini -->|"licaoId, titulo"| Lic["Lição + quiz"]
    Tri -->|"licaoId, titulo"| Lic
    Sim --> Atv["Explorar ativos"]
    Sim -->|ticker| Det["Detalhe do ativo"]
    Atv -->|ticker| Det
    Per --> Edi["Editar perfil"]
```

## Organização do código

```
backend/
  src/server.js            sobe o Express na porta 3333
  src/app.js               middlewares (CORS, JSON, log) e rotas
  src/db.js                conexão SQLite, criação das tabelas e carga inicial
  src/validacao.js         regras de validação reutilizáveis
  src/erros.js             HttpError + middleware que converte erro em JSON
  src/routes/*.js          usuarios, licoes (+ progresso), ativos, posicoes
  database/schema.sql      tabelas e relacionamentos
  database/seed.sql        lições, ativos e usuários de exemplo
  test/api.test.js         testes de ponta a ponta (npm test)

invest-up/src/
  App.tsx                  fontes, tema, NavigationContainer
  navigation/              RootNavigator (stack), AbasNavigator (tabs), tipos dos parâmetros
  screens/                 10 telas
  components/ui/           componentes reutilizáveis (botão, card, campo, estados de carregamento/erro…)
  components/              PerfilForm, IndicadoresCard, MaquinaDoTempo, navegação
  services/                api.ts (fetch), investUp.ts (backend), externas.ts (APIs públicas)
  hooks/useRequisicao.ts   useState + useEffect com carregando/erro/recarregar
  context/UsuarioContext   usuário logado
  theme/                   tokens do design system Kinetic Obsidian
```
