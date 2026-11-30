#!/usr/bin/env bash
# Atualiza o backend no servidor com a última versão da branch main.
# Uso (como root): bash /opt/invest-up/backend/deploy/atualizar.sh
set -euo pipefail

cd /opt/invest-up
git pull --ff-only
bash backend/deploy/instalar.sh
