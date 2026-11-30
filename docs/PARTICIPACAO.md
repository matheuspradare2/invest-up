# Relatório de participação

Divisão de responsabilidades do grupo, seguindo as frentes sugeridas pelo professor. Como o grupo tem 5 integrantes para 6 frentes, um integrante ficou com duas.

| Integrante | Matrícula | Responsabilidade | Atividades desenvolvidas |
|---|---|---|---|
| Arthur Nobre Lins Nascimento | 01851266 | Consumo de API externa e formulários | Integração com as APIs do Banco Central (Selic, CDI e IPCA), brapi.dev (cotações da B3) e AwesomeAPI (cripto), com tempo limite e tratamento de erro; formulários de cadastro, edição de perfil e compra/edição de posição, com validação campo a campo; card de indicadores e "máquina do tempo" de juros compostos. |
| Daniel Silva Borges | 01857634 | Backend e rotas REST | API REST em Node.js com Express: rotas de usuários, lições e progresso, ativos e posições (GET, POST, PUT, PATCH, DELETE); validação dos dados, códigos de status HTTP e respostas de erro em JSON; chave de acesso opcional por cabeçalho `X-Api-Key`; endpoint `/saude` usado pela busca automática do servidor. |
| Levi Lael Holland da Silva | 01514032 | Navegação e telas | Stack Navigation e Bottom Tab Navigation com React Navigation, parâmetros tipados entre telas (lição, ativo); telas de Início, Trilha, Lição com quiz, Simulador, Explorar ativos, Detalhe do ativo, Ranking, Perfil e Servidor; listas com FlatList, busca e filtros; gravação do vídeo de apresentação. |
| Matheus Alexandre Gomes Pereira | 01510625 | Interface e componentes; integração geral, testes e documentação | Design system Kinetic Obsidian (cores, tipografia, espaçamento) e componentes reutilizáveis (botões, cards, campos, estados de carregamento e erro, ícone e splash do app); integração do app com o backend e persistência da sessão; testes automatizados da API; hospedagem do backend no servidor, geração do APK no GitHub Actions e documentação (README, API, arquitetura, deploy e checklist dos requisitos). |
| Walter Jatobá Santos | 01781046 | Modelagem do banco de dados e integração | Modelagem das 5 tabelas no SQLite (usuários, ativos, posições, lições e progresso) com chaves estrangeiras, restrições e exclusão em cascata; scripts `schema.sql` e `seed.sql` com a carga inicial (lições, ativos e usuários de exemplo); camada de acesso ao banco e transações no backend; persistência dos dados entre reinícios. |

## Vídeo de apresentação

Gravado pelo Levi, mostrando a tela do app e o sistema funcionando. Enviado ao professor junto com o trabalho.

Versão detalhada, em Word: [Relatorio-de-participacao.docx](Relatorio-de-participacao.docx).
