import cors from 'cors';
import express from 'express';

import { exigirChave, limitarRequisicoes } from './autenticacao.js';
import { rotaInexistente, tratarErros } from './erros.js';
import { ativosRouter } from './routes/ativos.js';
import { licoesRouter, progressoRouter } from './routes/licoes.js';
import { posicoesDoUsuarioRouter, posicoesRouter } from './routes/posicoes.js';
import { usuariosRouter } from './routes/usuarios.js';

export const app = express();

app.disable('x-powered-by'); // não anuncia que o servidor é Express
app.use(cors());
app.use(express.json({ limit: '20kb' })); // os corpos da API são pequenos; evita payloads gigantes
app.use('/api', limitarRequisicoes());

// Log simples de cada requisição: método, rota, status e tempo
app.use((req, res, next) => {
  const inicio = Date.now();
  res.on('finish', () => console.log(`${req.method} ${req.originalUrl} → ${res.statusCode} (${Date.now() - inicio} ms)`));
  next();
});

app.use('/api', exigirChave);

// `app` identifica este backend para a busca automática do servidor na rede (app › tela Servidor)
app.get('/api/saude', (_req, res) => res.json({ status: 'ok', app: 'invest-up', horario: new Date().toISOString() }));

app.use('/api/usuarios/:usuarioId/posicoes', posicoesDoUsuarioRouter);
app.use('/api/usuarios/:usuarioId/progresso', progressoRouter);
app.use('/api/usuarios', usuariosRouter);
app.use('/api/licoes', licoesRouter);
app.use('/api/ativos', ativosRouter);
app.use('/api/posicoes', posicoesRouter);

app.use(rotaInexistente);
app.use(tratarErros);
