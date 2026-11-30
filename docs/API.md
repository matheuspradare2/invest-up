# Documentação da API — Invest Up

API REST do backend próprio (`backend/`, Node.js + Express + SQLite).

- **Base URL:** `http://SERVIDOR:3333/api` (o endereço do servidor do grupo vai dentro do APK) ou `http://localhost:3333/api` (desenvolvimento)
- **Formato:** JSON na ida e na volta (`Content-Type: application/json`)
- **Autenticação:** no servidor, toda rota exige o cabeçalho `X-Api-Key` com a chave de acesso (enviada pelo app). Só `/saude` fica aberta. Em desenvolvimento, sem `API_KEY` definida, a API fica aberta.
- **Erros:** sempre `{ "erro": "mensagem", "detalhes": { "campo": "motivo" } }` (`detalhes` só em erros de validação)

| Status | Quando |
|---|---|
| 200 OK | Consulta ou atualização com sucesso |
| 201 Created | Registro criado (com cabeçalho `Location`) |
| 204 No Content | Registro excluído |
| 400 Bad Request | Dados inválidos, parâmetro inválido ou JSON malformado |
| 401 Unauthorized | Chave de acesso ausente ou errada (`X-Api-Key`) |
| 404 Not Found | Registro ou rota inexistente |
| 409 Conflict | Registro duplicado (e-mail já usado, ativo já na carteira) |
| 500 Internal Server Error | Erro inesperado |

## Resumo dos endpoints

| Método | Rota | Descrição |
|---|---|---|
| GET | `/saude` | Verifica se a API está no ar: `{ "status": "ok", "app": "invest-up", "horario": "…" }`. O campo `app` é como o aplicativo reconhece este backend ao procurar o servidor na rede local |
| GET | `/usuarios?busca=&email=` | Ranking por XP, com busca por nome ou e-mail exato |
| GET | `/usuarios/:id` | Perfil + estatísticas |
| POST | `/usuarios` | Cadastra usuário |
| PUT | `/usuarios/:id` | Atualiza o perfil inteiro |
| DELETE | `/usuarios/:id` | Exclui a conta (posições e progresso em cascata) |
| GET | `/licoes?nivel=&busca=&usuarioId=` | Trilha de lições, com status do usuário |
| GET | `/licoes/:id?usuarioId=` | Lição completa com o quiz |
| POST | `/usuarios/:id/progresso` | Responde o quiz; se acertar, grava a conclusão e soma XP |
| DELETE | `/usuarios/:id/progresso/:licaoId` | Refaz a lição (remove a conclusão e o XP) |
| GET | `/ativos?tipo=&busca=` | Catálogo de ativos do simulador |
| GET | `/ativos/:ticker` | Um ativo |
| GET | `/usuarios/:id/posicoes` | Carteira simulada do usuário |
| POST | `/usuarios/:id/posicoes` | Registra uma compra simulada |
| GET | `/posicoes/:id` | Uma posição |
| PATCH | `/posicoes/:id` | Altera quantidade e/ou preço médio |
| DELETE | `/posicoes/:id` | Remove o ativo da carteira |

---

## Usuários

### `GET /usuarios`

Parâmetros de consulta (opcionais):

| Parâmetro | Tipo | Descrição |
|---|---|---|
| `busca` | texto | Parte do nome |
| `email` | texto | E-mail exato (usado na tela "Entrar") |

```http
GET /api/usuarios?busca=bea
```

```json
[
  {
    "id": 1, "nome": "Beatriz Lima", "email": "beatriz@exemplo.com",
    "objetivo": "liberdade", "perfilRisco": "moderado", "experiencia": "curioso",
    "xp": 410, "criadoEm": "2026-10-30 14:13:46", "atualizadoEm": "2026-10-30 14:13:46",
    "ranking": 1, "licoesConcluidas": 8
  }
]
```

### `GET /usuarios/:id`

```json
{
  "id": 5, "nome": "Alex Teste", "email": "alex@teste.com", "objetivo": "liberdade",
  "perfilRisco": "moderado", "experiencia": "iniciante", "xp": 40,
  "criadoEm": "2026-10-30 15:02:11", "atualizadoEm": "2026-10-30 15:04:52",
  "estatisticas": {
    "licoesConcluidas": 1, "totalLicoes": 10, "estrelas": 2, "posicoes": 1,
    "valorInvestido": 534.2, "ranking": 5, "sequenciaDias": 1
  }
}
```

Erros: `400` (id não numérico), `404` (usuário não existe).

### `POST /usuarios`

| Campo | Regra |
|---|---|
| `nome` | obrigatório, 2 a 60 caracteres |
| `email` | obrigatório, formato de e-mail, único |
| `objetivo` | `liberdade`, `imovel`, `inflacao` ou `tecnologia` |
| `perfilRisco` | `conservador`, `moderado` ou `arrojado` |
| `experiencia` | `iniciante`, `curioso` ou `praticante` |

```http
POST /api/usuarios
Content-Type: application/json

{ "nome": "Alex Teste", "email": "alex@teste.com", "objetivo": "liberdade",
  "perfilRisco": "moderado", "experiencia": "iniciante" }
```

Resposta `201 Created` com o mesmo formato de `GET /usuarios/:id`.

Exemplo de erro `400`:

```json
{
  "erro": "Dados inválidos.",
  "detalhes": { "nome": "Deve ter entre 2 e 60 caracteres.", "email": "E-mail inválido." }
}
```

Exemplo de erro `409`: `{ "erro": "Já existe um usuário com este e-mail.", "detalhes": { "email": "E-mail já cadastrado." } }`

### `PUT /usuarios/:id`

Mesmo corpo e regras do `POST` (todos os campos). Resposta `200` com o usuário atualizado. Erros: `400`, `404`, `409`.

### `DELETE /usuarios/:id`

Resposta `204` sem corpo. As posições e o progresso do usuário são apagados junto (`ON DELETE CASCADE`).

---

## Lições e progresso

### `GET /licoes`

| Parâmetro | Descrição |
|---|---|
| `nivel` | `iniciante`, `intermediario` ou `avancado` (400 se outro valor) |
| `busca` | Parte do título ou do resumo |
| `usuarioId` | Preenche `concluida` e `estrelas` para este usuário |

```json
[
  { "id": 1, "ordem": 1, "titulo": "O que é investir?", "nivel": "iniciante",
    "resumo": "Por que deixar o dinheiro parado faz você perder poder de compra.",
    "duracaoMin": 2, "xp": 40, "concluida": true, "estrelas": 2 }
]
```

### `GET /licoes/:id`

Igual ao item da lista, mais `conteudo`, `analogia`, `pergunta` e `opcoes` (4 textos). A resposta certa **não** é enviada ao app.

### `POST /usuarios/:id/progresso`

| Campo | Regra |
|---|---|
| `licaoId` | inteiro, lição existente |
| `resposta` | inteiro de 0 a 3 (índice da opção escolhida) |
| `tentativa` | inteiro ≥ 1 (3 estrelas na 1ª, 2 na 2ª, 1 depois) |

```http
POST /api/usuarios/5/progresso
{ "licaoId": 1, "resposta": 1, "tentativa": 2 }
```

- Errou: `200` → `{ "correta": false, "xpGanho": 0, "estrelas": 0 }`
- Acertou pela primeira vez: `201` → `{ "correta": true, "estrelas": 2, "xpGanho": 40, "xpTotal": 40 }`
- Acertou uma lição já concluída: `200`, mantém a melhor nota e não soma XP de novo.

### `DELETE /usuarios/:id/progresso/:licaoId`

Remove a conclusão e devolve o XP da lição. `204`, ou `404` se a lição não estava concluída.

---

## Ativos e carteira simulada

### `GET /ativos`

| Parâmetro | Descrição |
|---|---|
| `tipo` | `acao`, `fii`, `etf` ou `cripto` |
| `busca` | Parte do ticker ou do nome |

```json
[
  { "id": 1, "ticker": "PETR4", "nome": "Petrobras PN", "tipo": "acao", "risco": "alto",
    "descricao": "Maior empresa de petróleo e gás do Brasil…",
    "fonteCotacao": "brapi", "codigoCotacao": "PETR4" }
]
```

`fonteCotacao` e `codigoCotacao` dizem ao app em qual API externa buscar o preço real.

### `GET /usuarios/:id/posicoes`

```json
[
  { "id": 6, "usuarioId": 5, "quantidade": 15, "precoMedio": 53.42, "valorInvestido": 801.3,
    "criadoEm": "2026-10-30 15:10:02", "atualizadoEm": "2026-10-30 15:11:40",
    "ativo": { "id": 1, "ticker": "PETR4", "nome": "Petrobras PN", "tipo": "acao", "…": "…" } }
]
```

### `POST /usuarios/:id/posicoes`

| Campo | Regra |
|---|---|
| `ticker` | obrigatório, precisa existir no catálogo (404 se não) |
| `quantidade` | número > 0 |
| `precoMedio` | número > 0 |

```http
POST /api/usuarios/5/posicoes
{ "ticker": "PETR4", "quantidade": 10, "precoMedio": 53.42 }
```

`201` com a posição criada. `409` se o ativo já está na carteira (o corpo traz `detalhes.posicaoId` para editar).

### `PATCH /posicoes/:id`

Envie `quantidade` e/ou `precoMedio` (números > 0).

```http
PATCH /api/posicoes/6
{ "quantidade": 15 }
```

`200` com a posição atualizada. `400` se nenhum campo vier ou se algum for inválido.

### `DELETE /posicoes/:id`

`204` sem corpo; `404` se a posição não existe.

---

## APIs externas (chamadas pelo app)

Não passam pelo backend: o app consulta direto e trata os erros na tela (`invest-up/src/services/externas.ts`).

| API | Uso no app | Exemplo |
|---|---|---|
| Banco Central — SGS | Selic, CDI e IPCA 12 meses (Início e Máquina do tempo) | `https://api.bcb.gov.br/dados/serie/bcdata.sgs.432/dados/ultimos/1?formato=json` |
| brapi.dev | Cotação de ações, FIIs e ETFs da B3 | `https://brapi.dev/api/quote/PETR4` |
| AwesomeAPI | Cotação de Bitcoin e Ethereum em reais | `https://economia.awesomeapi.com.br/json/last/BTC-BRL` |

Sem token, a brapi.dev só libera PETR4, VALE3, ITUB4 e MGLU3. Para FIIs e ETFs, crie um token gratuito em brapi.dev e coloque em `invest-up/.env` (`EXPO_PUBLIC_BRAPI_TOKEN`). Sem ele, o app mostra "cotação indisponível" para esses ativos, sem quebrar.
