#!/usr/bin/env bash
# Inicia backend e frontend do Sistema Hospitalar
set -e

ROOT_DIR="$(cd "$(dirname "$0")" && pwd)"
mkdir -p /tmp/opencode

echo "=============================================="
echo "  Sistema Hospitalar - Iniciando serviços"
echo "=============================================="

if [ ! -d "$ROOT_DIR/backend/node_modules" ]; then
  echo "Instalando dependências do backend..."
  cd "$ROOT_DIR/backend" && npm install --quiet
fi

if [ ! -d "$ROOT_DIR/frontend/node_modules" ]; then
  echo "Instalando dependências do frontend..."
  cd "$ROOT_DIR/frontend" && npm install --quiet
fi

# Backend (só inicia se ainda não estiver respondendo na porta 3001)
if curl -s http://localhost:3001/ > /dev/null 2>&1; then
  echo "Backend já está rodando em http://localhost:3001"
else
  echo "Iniciando backend (http://localhost:3001)..."
  cd "$ROOT_DIR/backend"
  nohup npx ts-node src/main.ts > /tmp/opencode/hospital-backend.log 2>&1 &
  echo $! > /tmp/opencode/hospital-backend.pid
  for i in $(seq 1 30); do
    if curl -s http://localhost:3001/ > /dev/null 2>&1; then
      echo "Backend online!"
      break
    fi
    sleep 1
  done
fi

# Frontend (só inicia se ainda não estiver respondendo na porta 5173)
if curl -s http://localhost:5173/ > /dev/null 2>&1; then
  echo "Frontend já está rodando em http://localhost:5173"
else
  echo "Iniciando frontend (http://localhost:5173)..."
  cd "$ROOT_DIR/frontend"
  nohup npm run dev > /tmp/opencode/hospital-frontend.log 2>&1 &
  echo $! > /tmp/opencode/hospital-frontend.pid
  for i in $(seq 1 20); do
    if curl -s http://localhost:5173/ > /dev/null 2>&1; then
      echo "Frontend online!"
      break
    fi
    sleep 1
  done
fi

echo ""
echo "=============================================="
echo "  Sistema Hospitalar rodando!"
echo "  Frontend: http://localhost:5173"
echo "  Backend:  http://localhost:3001"
echo "=============================================="
echo "Para parar: ./stop-all.sh"
