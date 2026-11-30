# Deploy do backend no servidor

O backend roda num servidor Linux (Debian 12) como serviço do systemd. Com ele no ar, o app funciona de qualquer rede, sem ninguém rodar o backend no próprio computador.

## Onde está cada coisa

| Item | Valor |
|---|---|
| Servidor | Debian 12 na rede do grupo, acessível pelo IP público dela (o mesmo gravado no secret `EXPO_PUBLIC_API_URL`) |
| Código | `/opt/invest-up` (clone do repositório pela chave de deploy, só leitura) |
| Serviço | `investup-api` (`/etc/systemd/system/investup-api.service`), usuário de sistema `investup` |
| Banco | `/var/lib/investup/investup.db` (fora da pasta do código; sobrevive a atualizações) |
| Variáveis opcionais | `/etc/investup/api.env` (ex.: `API_KEY=...`) |
| Porta | 3333 (HTTP) |
| Acesso de fora | redirecionamento no roteador: porta 3333 do IP público → porta 3333 do servidor |

Arquivos do deploy no repositório: [`backend/deploy/`](../backend/deploy) (`instalar.sh`, `atualizar.sh`, `investup-api.service`).

## Comandos do dia a dia (no servidor, como root)

```bash
systemctl status investup-api          # está rodando?
journalctl -u investup-api -f          # log ao vivo (cada requisição aparece)
systemctl restart investup-api         # reiniciar
bash /opt/invest-up/backend/deploy/atualizar.sh   # puxar a main e reinstalar
```

Teste rápido: `curl http://localhost:3333/api/saude` deve responder `{"status":"ok","app":"invest-up",...}`.

## Instalação do zero (se precisar refazer)

Pré-requisitos no servidor: Node.js 22.13+, git, e uma chave SSH cadastrada como *deploy key* (só leitura) no repositório do GitHub.

```bash
git clone git@github.com:matheuspradare2/invest-up.git /opt/invest-up
bash /opt/invest-up/backend/deploy/instalar.sh
```

O `instalar.sh` cria o usuário `investup`, a pasta do banco, instala as dependências de produção, registra o serviço e o inicia. Pode ser rodado de novo a qualquer momento.

## Chave de acesso (API_KEY)

Com a porta aberta na internet, qualquer pessoa poderia criar e apagar dados. Para proteger, defina uma chave no servidor e a mesma chave no app:

1. No servidor:

```bash
mkdir -p /etc/investup && printf 'API_KEY=%s\n' "$(openssl rand -hex 24)" > /etc/investup/api.env && chmod 600 /etc/investup/api.env && cat /etc/investup/api.env && systemctl restart investup-api
```

2. No GitHub: atualize o secret `EXPO_PUBLIC_API_KEY` (Settings › Secrets and variables › Actions, ou `gh secret set EXPO_PUBLIC_API_KEY`) e gere o APK de novo. Para o Expo Go, o mesmo valor vai no `.env` local.

Com a chave ativa, o backend responde `401` a qualquer rota sem o cabeçalho `X-Api-Key`, menos a `/api/saude`, que fica aberta para o app encontrar o servidor. Sem `API_KEY` definida, o backend fica aberto (modo rede local).

## Apontar o app para o servidor

O secret `EXPO_PUBLIC_API_URL` do GitHub Actions recebe `http://IP-PUBLICO:3333/api`. Esse vira o endereço padrão do APK. Os secrets ficam criptografados no GitHub e só são lidos pelo workflow na hora do build; não aparecem no código nem nos logs. A tela **Servidor** do app continua permitindo trocar o endereço, e a busca na rede local continua como alternativa se o servidor cair.

## Backup do banco

É um arquivo só. Para copiar para o computador:

```bash
scp root@SERVIDOR:/var/lib/investup/investup.db ./investup-backup.db
```

Para zerar o banco com os dados iniciais: parar o serviço, apagar o arquivo e iniciar de novo (`systemctl stop investup-api && rm /var/lib/investup/investup.db && systemctl start investup-api`).
