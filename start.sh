#!/bin/bash

# Script para iniciar todos os serviços da aplicação

echo "🚀 Iniciando aplicação WebSocket..."

# Cores para output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Função para verificar se uma porta está em uso
check_port() {
    if lsof -Pi :$1 -sTCP:LISTEN -t >/dev/null ; then
        return 0
    else
        return 1
    fi
}

# Verificar portas
echo -e "${YELLOW}Verificando portas...${NC}"
if check_port 1230; then
    echo -e "${YELLOW}⚠️  Porta 1230 (Laravel) já está em uso${NC}"
fi
if check_port 1231; then
    echo -e "${YELLOW}⚠️  Porta 1231 (Vue.js) já está em uso${NC}"
fi
if check_port 3001; then
    echo -e "${YELLOW}⚠️  Porta 3001 (WebSocket) já está em uso${NC}"
fi

echo ""
echo -e "${GREEN}Iniciando serviços...${NC}"
echo ""

# Terminal 1 - Laravel
echo -e "${BLUE}📦 Backend Laravel (porta 1230)${NC}"
cd appteste_api
php artisan serve --port=1230 > /dev/null 2>&1 &
LARAVEL_PID=$!
cd ..

# Terminal 2 - WebSocket
echo -e "${BLUE}🔌 Servidor WebSocket (porta 3001)${NC}"
cd websocket-server
npm start > /dev/null 2>&1 &
WEBSOCKET_PID=$!
cd ..

# Terminal 3 - Vue.js
echo -e "${BLUE}🎨 Frontend Vue.js (porta 1231)${NC}"
cd appteste_app
yarn dev > /dev/null 2>&1 &
VUE_PID=$!
cd ..

echo ""
echo -e "${GREEN}✅ Todos os serviços iniciados!${NC}"
echo ""
echo "Acesse:"
echo "  - Frontend: http://localhost:1231"
echo "  - Backend:  http://localhost:1230"
echo "  - WebSocket: ws://localhost:3001"
echo ""
echo "PIDs dos processos:"
echo "  - Laravel: $LARAVEL_PID"
echo "  - WebSocket: $WEBSOCKET_PID"
echo "  - Vue.js: $VUE_PID"
echo ""
echo "Para parar os serviços, execute: kill $LARAVEL_PID $WEBSOCKET_PID $VUE_PID"

# Salvar PIDs em arquivo
echo "$LARAVEL_PID $WEBSOCKET_PID $VUE_PID" > .pids

