# Plano B: usar o app com um backend local

**Normalmente você não precisa deste guia.** O backend do Invest Up roda num servidor na internet (ver [DEPLOY.md](DEPLOY.md)), e o APK já vem apontando para ele. Basta instalar o app e abrir.

Use este guia só em duas situações:

- o servidor está fora do ar e você precisa do app funcionando mesmo assim;
- você está mexendo no código do backend e quer testar no celular antes de publicar.

Nos dois casos, o backend roda no **seu computador** e o celular precisa estar **na mesma rede** que ele.

## 1. Rodar o backend no computador

Precisa do **Node.js 22.13 ou mais novo** (`node -v`; se não tiver, baixe em https://nodejs.org, versão LTS). Na pasta do projeto:

```bash
cd backend
```
```bash
npm install
```
```bash
npm start
```

Deve aparecer `Invest Up API rodando em http://localhost:3333/api`. Deixe esse terminal aberto. Quando o Windows perguntar se o Node.js pode aceitar conexões, marque as duas opções (redes privadas e públicas) e clique em **Permitir acesso**.

Teste no navegador do computador: http://localhost:3333/api/saude deve mostrar `{"status":"ok",...}`.

## 2. Celular e computador no mesmo roteador

- Computador no cabo e celular no Wi-Fi funciona, desde que seja o mesmo roteador.
- Desligue os dados móveis (4G/5G) no celular enquanto testa.

## 3. Apontar o app para o computador

Abra o app. Como o servidor padrão não responde (ou se você quiser forçar), vá em **Configurar servidor** (no fim da tela de cadastro, ou no Perfil) e toque em **Procurar servidor na rede**. O app varre a rede e encontra o backend sozinho em poucos segundos.

Se não encontrar, descubra o IP do computador com `ipconfig` (linha **Endereço IPv4** do adaptador em uso: Ethernet se for cabo, Wi-Fi se for sem fio), digite só o IP no campo **Endereço do backend** e toque em **Salvar e conectar**. A porta 3333 e o `/api` são completados sozinhos.

Para voltar ao servidor da internet depois, toque em **Voltar ao endereço padrão** na mesma tela.

## Se não funcionar

| Situação | O que fazer |
|---|---|
| A busca não acha e o IP digitado também não conecta | Firewall do Windows: abra "Firewall do Windows Defender" › "Permitir um aplicativo pelo firewall" › marque **Node.js** em Privada e Pública. Ou pare o backend (`Ctrl + C`), rode `npm start` de novo e clique em **Permitir acesso**. |
| Wi-Fi de faculdade ou empresa | Essas redes costumam bloquear a comunicação entre aparelhos. Ligue o roteador Wi-Fi do celular (hotspot), conecte o computador nele e procure o servidor de novo. |
| "Já existe um usuário com este e-mail" | Use outro e-mail ou toque em **Já tenho cadastro**. Para zerar o banco local: `npm run db:reset` na pasta `backend`. |

## Alternativa: Expo Go

Também dá para rodar o app sem APK, pelo **Expo Go** (Play Store). Com o backend rodando (passo 1), em outro terminal: `cd invest-up`, `npm install`, `npx expo start`, e leia o QR code com o Expo Go. Nesse modo o app descobre o IP do computador sozinho.
