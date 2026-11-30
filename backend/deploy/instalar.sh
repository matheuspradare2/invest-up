#!/usr/bin/env bash
# Instala ou atualiza o backend do Invest Up como serviço do systemd.
# Uso (como root, no servidor): bash /opt/invest-up/backend/deploy/instalar.sh
# Pré-requisitos: Node.js 22.13+ e o repositório clonado em /opt/invest-up.
set -euo pipefail

APP_DIR=/opt/invest-up
DATA_DIR=/var/lib/investup
SERVICO=investup-api
NODE_BIN=$(command -v node)

echo "Node: $($NODE_BIN -v) em $NODE_BIN"

# Usuário de sistema sem login, dono só da pasta do banco
if ! id -u investup >/dev/null 2>&1; then
  useradd --system --home-dir "$DATA_DIR" --shell /usr/sbin/nologin investup
fi
mkdir -p "$DATA_DIR" /etc/investup
chown investup:investup "$DATA_DIR"
chmod 750 "$DATA_DIR"

# Dependências de produção
cd "$APP_DIR/backend"
npm ci --omit=dev --no-audit --no-fund

# Serviço
sed "s#__NODE__#$NODE_BIN#" deploy/$SERVICO.service > /etc/systemd/system/$SERVICO.service
systemctl daemon-reload
systemctl enable "$SERVICO" >/dev/null
systemctl restart "$SERVICO"
sleep 2
systemctl --no-pager --lines=5 status "$SERVICO" || true

echo
echo "Teste: curl -s http://localhost:3333/api/saude"
curl -s http://localhost:3333/api/saude && echo
