// Testes de ponta a ponta da API com banco temporário.
// Uso: npm test
import assert from 'node:assert/strict';
import { rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, before, test } from 'node:test';

const caminho = join(tmpdir(), `investup-teste-${process.pid}.db`);
process.env.DB_PATH = caminho;

const { app } = await import('../src/app.js');
const { db, inicializarBanco } = await import('../src/db.js');

let servidor;
let base;

before(() => {
  inicializarBanco();
  servidor = app.listen(0);
  base = `http://localhost:${servidor.address().port}/api`;
});

after(() => {
  servidor.close();
  db.close();
  rmSync(caminho, { force: true });
});

async function chamar(metodo, rota, corpo, cabecalhos = {}) {
  const resposta = await fetch(base + rota, {
    method: metodo,
    headers: { ...(corpo ? { 'Content-Type': 'application/json' } : {}), ...cabecalhos },
    body: corpo ? JSON.stringify(corpo) : undefined,
  });
  const texto = await resposta.text();
  return { status: resposta.status, corpo: texto ? JSON.parse(texto) : null };
}

const novoUsuario = {
  nome: 'Alex Teste',
  email: 'alex@teste.com',
  objetivo: 'liberdade',
  perfilRisco: 'moderado',
  experiencia: 'iniciante',
};

test('CRUD de usuário com validação', async () => {
  const invalido = await chamar('POST', '/usuarios', { nome: 'A', email: 'x' });
  assert.equal(invalido.status, 400);
  assert.ok(invalido.corpo.detalhes.nome && invalido.corpo.detalhes.email && invalido.corpo.detalhes.objetivo);

  const criado = await chamar('POST', '/usuarios', novoUsuario);
  assert.equal(criado.status, 201);
  assert.equal(criado.corpo.xp, 0);

  const duplicado = await chamar('POST', '/usuarios', novoUsuario);
  assert.equal(duplicado.status, 409);

  const id = criado.corpo.id;
  const atualizado = await chamar('PUT', `/usuarios/${id}`, { ...novoUsuario, nome: 'Alex Silva' });
  assert.equal(atualizado.status, 200);
  assert.equal(atualizado.corpo.nome, 'Alex Silva');

  const busca = await chamar('GET', '/usuarios?busca=Silva');
  assert.deepEqual(busca.corpo.map((u) => u.id), [id]);

  assert.equal((await chamar('DELETE', `/usuarios/${id}`)).status, 204);
  assert.equal((await chamar('GET', `/usuarios/${id}`)).status, 404);
});

test('quiz grava progresso, soma XP e permite refazer', async () => {
  const { corpo: usuario } = await chamar('POST', '/usuarios', { ...novoUsuario, email: 'quiz@teste.com' });
  const rota = `/usuarios/${usuario.id}/progresso`;

  const errada = await chamar('POST', rota, { licaoId: 1, resposta: 0, tentativa: 1 });
  assert.deepEqual(errada.corpo, { correta: false, xpGanho: 0, estrelas: 0 });

  const certa = await chamar('POST', rota, { licaoId: 1, resposta: 1, tentativa: 2 });
  assert.equal(certa.status, 201);
  assert.equal(certa.corpo.estrelas, 2);
  assert.equal(certa.corpo.xpTotal, 40);

  const trilha = await chamar('GET', `/licoes?nivel=iniciante&usuarioId=${usuario.id}`);
  assert.equal(trilha.corpo[0].concluida, true);
  assert.ok(trilha.corpo.every((l) => l.nivel === 'iniciante'));

  assert.equal((await chamar('DELETE', `${rota}/1`)).status, 204);
  assert.equal((await chamar('GET', `/usuarios/${usuario.id}`)).corpo.xp, 0);
});

test('carteira: cadastrar, consultar, alterar e remover posição', async () => {
  const { corpo: usuario } = await chamar('POST', '/usuarios', { ...novoUsuario, email: 'carteira@teste.com' });
  const rota = `/usuarios/${usuario.id}/posicoes`;

  assert.equal((await chamar('POST', rota, { ticker: 'XXXX9', quantidade: 1, precoMedio: 10 })).status, 404);
  assert.equal((await chamar('POST', rota, { ticker: 'PETR4', quantidade: -1, precoMedio: 10 })).status, 400);

  const criada = await chamar('POST', rota, { ticker: 'petr4', quantidade: 10, precoMedio: 35.5 });
  assert.equal(criada.status, 201);
  assert.equal(criada.corpo.ativo.ticker, 'PETR4');
  assert.equal(criada.corpo.valorInvestido, 355);

  assert.equal((await chamar('POST', rota, { ticker: 'PETR4', quantidade: 1, precoMedio: 1 })).status, 409);

  const alterada = await chamar('PATCH', `/posicoes/${criada.corpo.id}`, { quantidade: 20 });
  assert.equal(alterada.corpo.quantidade, 20);
  assert.equal(alterada.corpo.precoMedio, 35.5);

  assert.equal((await chamar('GET', rota)).corpo.length, 1);
  assert.equal((await chamar('DELETE', `/posicoes/${criada.corpo.id}`)).status, 204);
  assert.equal((await chamar('GET', rota)).corpo.length, 0);
});

test('chave de acesso só é exigida quando API_KEY está definida', async () => {
  assert.equal((await chamar('GET', '/licoes')).status, 200); // sem API_KEY: aberto

  process.env.API_KEY = 'segredo-de-teste';
  try {
    assert.equal((await chamar('GET', '/licoes')).status, 401);
    assert.equal((await chamar('GET', '/licoes', undefined, { 'X-Api-Key': 'errada' })).status, 401);
    assert.equal((await chamar('GET', '/licoes', undefined, { 'X-Api-Key': 'segredo-de-teste' })).status, 200);
    assert.equal((await chamar('GET', '/saude')).status, 200); // /saude continua aberto para a descoberta
  } finally {
    delete process.env.API_KEY;
  }
});

test('filtros de ativos e erros de rota', async () => {
  const saude = await chamar('GET', '/saude');
  assert.equal(saude.status, 200);
  assert.equal(saude.corpo.app, 'invest-up'); // o app usa este campo para achar o backend na rede

  const fiis = await chamar('GET', '/ativos?tipo=fii');
  assert.ok(fiis.corpo.length > 0 && fiis.corpo.every((a) => a.tipo === 'fii'));
  assert.equal((await chamar('GET', '/ativos?tipo=imovel')).status, 400);
  assert.equal((await chamar('GET', '/ativos/KNRI11')).corpo.fonteCotacao, 'brapi');
  assert.equal((await chamar('GET', '/nao-existe')).status, 404);
  const grande = await chamar('POST', '/usuarios', { nome: 'x'.repeat(30_000) });
  assert.equal(grande.status, 413);
  assert.equal((await chamar('GET', '/usuarios/abc')).status, 400);
});
