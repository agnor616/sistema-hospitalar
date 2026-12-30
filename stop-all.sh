#!/usr/bin/env bash
# Para os servidores do Sistema Hospitalar
if [ -f /tmp/opencode/hospital-backend.pid ]; then
  kill $(cat /tmp/opencode/hospital-backend.pid) 2>/dev/null && echo "Backend parado" || true
fi
if [ -f /tmp/opencode/hospital-frontend.pid ]; then
  kill $(cat /tmp/opencode/hospital-frontend.pid) 2>/dev/null && echo "Frontend parado" || true
fi
pkill -f "ts-node src/main.ts" 2>/dev/null || true
pkill -f "vite" 2>/dev/null || true
echo "Todos os servidores foram parados."
