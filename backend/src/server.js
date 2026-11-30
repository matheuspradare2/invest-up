import { app } from './app.js';
import { caminhoBanco, inicializarBanco } from './db.js';

const PORTA = Number(process.env.PORT ?? 3333);

inicializarBanco();

// 0.0.0.0 para o celular na mesma rede Wi-Fi conseguir acessar
app.listen(PORTA, '0.0.0.0', () => {
  console.log(`Invest Up API rodando em http://localhost:${PORTA}/api`);
  console.log(`Banco SQLite: ${caminhoBanco}`);
});
