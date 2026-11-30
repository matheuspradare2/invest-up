-- Invest Up — carga inicial
-- Catálogo de ativos e trilha de lições (conteúdo do app) + usuários de exemplo para o ranking.
-- Roda só quando o banco está vazio (ver src/db.js) ou com `npm run db:reset`.

INSERT INTO ativos (ticker, nome, tipo, risco, descricao, fonte_cotacao, codigo_cotacao) VALUES
  ('PETR4', 'Petrobras PN', 'acao', 'alto',
   'Maior empresa de petróleo e gás do Brasil. O preço oscila com o petróleo no mundo e com decisões do governo, que é o acionista controlador.',
   'brapi', 'PETR4'),
  ('VALE3', 'Vale ON', 'acao', 'alto',
   'Uma das maiores mineradoras do mundo, forte em minério de ferro. O resultado depende muito da demanda da China.',
   'brapi', 'VALE3'),
  ('ITUB4', 'Itaú Unibanco PN', 'acao', 'medio',
   'Maior banco privado do país. Bancos grandes costumam ter lucro estável e pagar dividendos com frequência.',
   'brapi', 'ITUB4'),
  ('MGLU3', 'Magazine Luiza ON', 'acao', 'alto',
   'Varejista com forte operação online. Sente muito os juros altos, porque vende a prazo e depende do consumo.',
   'brapi', 'MGLU3'),
  ('KNRI11', 'Kinea Renda Imobiliária', 'fii', 'medio',
   'Fundo imobiliário dono de lajes corporativas e galpões logísticos. Recebe aluguel dos inquilinos e repassa todo mês aos cotistas.',
   'brapi', 'KNRI11'),
  ('HGLG11', 'CSHG Logística', 'fii', 'medio',
   'Fundo imobiliário de galpões logísticos alugados para empresas de varejo e transporte.',
   'brapi', 'HGLG11'),
  ('BOVA11', 'iShares Ibovespa', 'etf', 'medio',
   'ETF que replica o Ibovespa: com uma cota você investe ao mesmo tempo nas maiores empresas da bolsa.',
   'brapi', 'BOVA11'),
  ('BTC', 'Bitcoin', 'cripto', 'alto',
   'Primeira criptomoeda, com oferta limitada a 21 milhões de unidades. Muito volátil: pode subir ou cair dezenas de por cento em semanas.',
   'awesomeapi', 'BTC-BRL'),
  ('ETH', 'Ethereum', 'cripto', 'alto',
   'Rede que roda contratos inteligentes e aplicativos descentralizados. O ether é a moeda usada para pagar as operações na rede.',
   'awesomeapi', 'ETH-BRL');

INSERT INTO licoes (ordem, titulo, nivel, resumo, conteudo, analogia, duracao_min, xp, pergunta, opcoes, resposta_certa) VALUES
  (1, 'O que é investir?', 'iniciante',
   'Por que deixar o dinheiro parado faz você perder poder de compra.',
   'Investir é emprestar ou aplicar seu dinheiro hoje para receber mais no futuro. Quem empresta recebe juros; quem compra um pedaço de um negócio participa do lucro.

O segredo está nos juros compostos: os rendimentos de um mês passam a render no mês seguinte. Com o tempo, o crescimento acelera.

R$ 200 por mês a 10% ao ano viram cerca de R$ 40 mil em 10 anos, sendo uns R$ 16 mil só de juros.',
   'É como uma bola de neve descendo o morro: começa pequena, mas cada volta junta mais neve do que a anterior.',
   2, 40,
   'O que são juros compostos?',
   '["Juros que só incidem sobre o valor inicial","Juros que rendem sobre os juros já recebidos","Uma taxa cobrada pelo banco para investir","Um tipo de imposto sobre investimentos"]',
   1),
  (2, 'Reserva de emergência', 'iniciante',
   'O primeiro passo antes de qualquer investimento com risco.',
   'A reserva de emergência cobre imprevistos como perda de emprego, conserto do carro ou problema de saúde. O recomendado é guardar de 3 a 6 meses do seu custo de vida.

Ela precisa de liquidez (sacar no mesmo dia) e segurança (não oscilar). Por isso costuma ficar no Tesouro Selic ou em CDB com liquidez diária.

Só depois de montar a reserva faz sentido investir em ações, FIIs ou cripto.',
   'É o estepe do carro: você torce para não usar, mas não sai de viagem sem ele.',
   3, 40,
   'Qual a principal característica de um investimento para a reserva de emergência?',
   '["Alto potencial de valorização","Liquidez diária e baixo risco","Pagar dividendos todo mês","Ter prazo de 5 anos"]',
   1),
  (3, 'Inflação e o IPCA', 'iniciante',
   'Entenda o inimigo silencioso do seu dinheiro.',
   'Inflação é o aumento geral dos preços. Se ela foi de 5% no ano, você precisa de 5% a mais de dinheiro para comprar as mesmas coisas.

No Brasil, a inflação oficial é medida pelo IPCA, calculado pelo IBGE todo mês. O Banco Central usa a taxa Selic para tentar mantê-la dentro da meta.

Um investimento só te deixa mais rico de verdade se render acima da inflação: é o chamado ganho real.',
   'Se o mercado aumenta o preço do pão e seu salário não sobe, o mesmo dinheiro passa a comprar menos pães.',
   3, 50,
   'Qual índice mede a inflação oficial no Brasil?',
   '["Selic","CDI","IPCA","Ibovespa"]',
   2),
  (4, 'Renda fixa: Tesouro e CDB', 'iniciante',
   'Emprestar dinheiro para o governo ou para um banco.',
   'Na renda fixa você empresta dinheiro e sabe a regra de remuneração desde o início.

No Tesouro Direto, quem recebe o empréstimo é o governo federal. O Tesouro Selic acompanha a taxa básica de juros e é o título mais usado para reserva.

No CDB, quem recebe é um banco. Muitos pagam um percentual do CDI (por exemplo, 100% do CDI). CDBs são protegidos pelo FGC até R$ 250 mil por CPF e por instituição.',
   'É como emprestar dinheiro a um amigo com um contrato dizendo quanto ele vai te devolver e quando.',
   4, 60,
   'Quem garante um CDB até R$ 250 mil por CPF e por instituição?',
   '["O Tesouro Nacional","A B3","O FGC (Fundo Garantidor de Créditos)","A CVM"]',
   2),
  (5, 'Ações: virando sócio', 'intermediario',
   'Comprar ações é comprar um pedacinho de uma empresa.',
   'Uma ação é uma fração do capital de uma empresa listada na bolsa (B3). Ao comprar, você vira sócio e participa dos lucros.

Você ganha de duas formas: valorização (vender mais caro do que comprou) e dividendos (parte do lucro distribuída aos acionistas).

O preço oscila todo dia. Por isso ações são para objetivos de longo prazo, com dinheiro que você não vai precisar tão cedo.',
   'Se o Itaú fosse uma pizza gigante, cada ação seria uma fatia minúscula, e o lucro dele seria dividido entre quem tem fatias.',
   4, 60,
   'Quais são as duas formas de ganhar dinheiro com ações?',
   '["Juros e correção monetária","Valorização e dividendos","Aluguel e taxa de administração","Cashback e bônus"]',
   1),
  (6, 'FIIs: senhorio com R$ 10', 'intermediario',
   'Receber aluguéis todo mês sem comprar um imóvel inteiro.',
   'Fundos imobiliários (FIIs) juntam o dinheiro de muitos investidores para comprar imóveis como shoppings, escritórios e galpões. As cotas são negociadas na bolsa, como ações.

O aluguel pago pelos inquilinos é repassado aos cotistas, geralmente todo mês. Para pessoa física, esses rendimentos costumam ser isentos de Imposto de Renda, cumpridas algumas condições.

Indicadores úteis: dividend yield (quanto rende por ano em relação ao preço), P/VP (preço da cota comparado ao valor dos imóveis) e vacância (percentual de imóveis vazios).',
   'É como ser dono de um pedacinho de vários prédios: se o inquilino paga o aluguel, um pouco cai na sua conta.',
   4, 60,
   'O que indica uma vacância alta em um FII?',
   '["Muitos imóveis do fundo estão sem inquilino","O fundo paga muitos dividendos","A cota está barata em relação aos imóveis","O fundo tem muitos cotistas"]',
   0),
  (7, 'Dividendos e retorno total', 'intermediario',
   'O ganho de verdade soma valorização e proventos.',
   'Olhar só para o preço engana. O retorno total de um investimento é a valorização do preço mais os proventos recebidos (dividendos, juros sobre capital próprio ou rendimentos de FIIs).

Exemplo: você comprou uma ação a R$ 20, ela foi para R$ 21 e pagou R$ 1,60 em dividendos no ano. A valorização foi de 5% e os dividendos, 8%. O retorno total foi de 13%.

Reinvestir os proventos acelera os juros compostos.',
   'Uma árvore frutífera vale pelo crescimento do tronco e também pelas frutas que dá todo ano.',
   3, 50,
   'Ação comprada a R$ 20, hoje vale R$ 21 e pagou R$ 1,60 de dividendos. Qual o retorno total?',
   '["5%","8%","13%","21%"]',
   2),
  (8, 'ETFs e diversificação', 'intermediario',
   'Não colocar todos os ovos na mesma cesta.',
   'Diversificar é espalhar o dinheiro entre ativos que não sobem e caem juntos. Se uma empresa vai mal, as outras compensam.

Um ETF é um fundo negociado na bolsa que replica um índice. O BOVA11, por exemplo, segue o Ibovespa: com uma cota você investe nas maiores empresas da B3 de uma vez.

ETFs costumam ter taxas baixas e são uma forma prática de começar em renda variável.',
   'É como pedir uma pizza meio a meio de vários sabores: se um não estiver bom, o resto da pizza salva o jantar.',
   3, 50,
   'O que faz um ETF como o BOVA11?',
   '["Garante rendimento fixo de 1% ao mês","Replica um índice da bolsa","Investe só em imóveis","É uma criptomoeda brasileira"]',
   1),
  (9, 'Criptoativos sem hype', 'avancado',
   'O que são, como funcionam e por que são tão arriscados.',
   'Criptoativos são moedas e tokens digitais registrados em redes descentralizadas (blockchain). O Bitcoin tem oferta limitada a 21 milhões de unidades; o Ethereum roda contratos inteligentes.

Eles não pagam juros nem dividendos: o retorno vem só da valorização, que depende da procura. Por isso a volatilidade é enorme.

Se for investir, use só uma pequena parte da carteira, guarde as chaves com cuidado e desconfie de promessas de ganho garantido.',
   'É um mercado de figurinhas raras: o valor depende de quantas pessoas querem a figurinha naquele momento.',
   4, 70,
   'Qual afirmação sobre o Bitcoin é verdadeira?',
   '["Paga dividendos mensais","Tem garantia do FGC","Tem oferta máxima de 21 milhões de unidades","Tem preço estável e previsível"]',
   2),
  (10, 'Perfil de risco e alocação', 'avancado',
   'Montar uma carteira que você consegue manter nos dias ruins.',
   'Perfil de risco é o quanto de oscilação você aguenta sem vender no desespero. Ele depende do seu objetivo, do prazo e da sua reação a perdas.

Um perfil conservador prioriza renda fixa; um moderado mistura renda fixa, FIIs e ações; um arrojado aceita mais ações e um pouco de cripto.

Rebalancear é voltar a carteira para os percentuais planejados de tempos em tempos: vender um pouco do que subiu demais e comprar do que ficou para trás.',
   'É como ajustar o tempero de uma receita: cada pessoa aguenta um nível de pimenta diferente.',
   5, 80,
   'O que é rebalancear a carteira?',
   '["Vender tudo quando a bolsa cai","Voltar aos percentuais planejados para cada tipo de ativo","Trocar de corretora todo ano","Investir só no ativo que mais subiu"]',
   1);

-- Usuários de exemplo para o ranking da comunidade
INSERT INTO usuarios (nome, email, objetivo, perfil_risco, experiencia, xp) VALUES
  ('Beatriz Lima', 'beatriz@exemplo.com', 'liberdade', 'moderado', 'curioso', 410),
  ('Caio Santos', 'caio@exemplo.com', 'tecnologia', 'arrojado', 'praticante', 320),
  ('Diana Rocha', 'diana@exemplo.com', 'imovel', 'conservador', 'iniciante', 190),
  ('Eduardo Melo', 'eduardo@exemplo.com', 'inflacao', 'moderado', 'curioso', 80);

INSERT INTO progresso (usuario_id, licao_id, estrelas) VALUES
  (1, 1, 3), (1, 2, 3), (1, 3, 2), (1, 4, 3), (1, 5, 3), (1, 6, 3), (1, 7, 2), (1, 8, 3),
  (2, 1, 3), (2, 2, 2), (2, 3, 3), (2, 4, 3), (2, 5, 3), (2, 9, 2),
  (3, 1, 3), (3, 2, 3), (3, 3, 3), (3, 4, 2),
  (4, 1, 2), (4, 2, 3);

INSERT INTO posicoes (usuario_id, ativo_id, quantidade, preco_medio) VALUES
  (1, 5, 10, 158.40), (1, 7, 5, 128.90),
  (2, 1, 30, 36.20), (2, 8, 0.002, 360000.00),
  (3, 3, 20, 33.10);
