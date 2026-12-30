#!/usr/bin/env bash
# Inicia backend e frontend do Sistema Hospitalar
set -e

ROOT_DIR="$(cd "$(dirname "$0")" && pwd)"

echo "=============================================="
echo "  Sistema Hospitalar - Iniciando serviços"
echo "=============================================="

# Verifica se as dependências do backend estão instaladas
if [ ! -d "$ROOT_DIR/backend/node_modules" ]; then
  echo "Instalando dependências do backend..."
  cd "$ROOT_DIR/backend"
  npm install --quiet
fi

# Verifica se as dependências do frontend estão instaladas
if [ ! -d "$ROOT_DIR/frontend/node_modules" ]; then
  echo "Instalando dependências do frontend..."
  cd "$ROOT_DIR/frontend"
  npm install --quiet
fi

# Inicia o backend em background
echo "Iniciando backend (http://localhost:3001)..."
cd "$ROOT_DIR/backend"
nohup npx ts-node src/main.ts > /tmp/opencode/hospital-backend.log 2>&1 &
BACKEND_PID=$!
echo "Backend PID: $BACKEND_PID"

# Espera o backend subir
echo "Aguardando backend ficar disponível..."
for i in $(seq 1 30); do
  if curl -s http://localhost:3001/ > /dev/null 2>&1; then
    echo "Backend online!"
    break
  fi
  sleep 1
done

# Inicia o frontend em background
echo "Iniciando frontend (http://localhost:5173)..."
cd "$ROOT_DIR/frontend"
nohup npm run dev -- --host > /tmp/opencode/hospital-frontend.log 2>&1 &
FRONTEND_PID=$!
echo "Frontend PID: $FRONTEND_PID"

echo ""
echo "=============================================="
echo "  Sistema Hospitalar rodando!"
echo "  Backend:  http://localhost:3001"
echo "  Frontend: http://localhost:5173"
echo "=============================================="
echo ""
echo "Para parar os servidores: ./stop-all.sh"
echo ""

# Salva PIDs para parada posterior
echo "$BACKEND_PID" > /tmp/opencode/hospital-backend.pid
echo "$FRONTEND_PID" > /tmp/opencode/hospital-frontend.pid
