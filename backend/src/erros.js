/** Erro com status HTTP, convertido em JSON pelo middleware `tratarErros`. */
export class HttpError extends Error {
  constructor(status, mensagem, detalhes) {
    super(mensagem);
    this.status = status;
    this.detalhes = detalhes;
  }
}

export const naoEncontrado = (recurso) => new HttpError(404, `${recurso} não encontrado(a).`);

export function rotaInexistente(req, _res, next) {
  next(new HttpError(404, `Rota ${req.method} ${req.path} não existe.`));
}

// O Express reconhece o middleware de erro pelos 4 parâmetros.
// eslint-disable-next-line no-unused-vars
export function tratarErros(erro, _req, res, _next) {
  if (erro instanceof HttpError) {
    return res.status(erro.status).json({ erro: erro.message, detalhes: erro.detalhes });
  }
  if (erro.type === 'entity.parse.failed') {
    return res.status(400).json({ erro: 'O corpo da requisição não é um JSON válido.' });
  }
  if (erro.type === 'entity.too.large') {
    return res.status(413).json({ erro: 'O corpo da requisição é grande demais.' });
  }
  if (String(erro.code).startsWith('ERR_SQLITE') && /UNIQUE/.test(erro.message)) {
    return res.status(409).json({ erro: 'Registro duplicado.' });
  }
  console.error(erro);
  return res.status(500).json({ erro: 'Erro interno no servidor.' });
}
