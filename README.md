# Aplicação WebSocket com Socket.io

Aplicação completa com backend Laravel, frontend Vue.js e servidor WebSocket usando Socket.io.

## Estrutura do Projeto

```
apptest/
├── appteste_api/          # Backend Laravel (API)
├── appteste_app/          # Frontend Vue.js
└── websocket-server/       # Servidor WebSocket Socket.io
```

## Pré-requisitos

- PHP 8.2+
- Node.js 20+
- Composer
- Yarn ou npm

## Instalação e Configuração

### 1. Backend (Laravel)

```bash
cd appteste_api
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate
```

### 2. Frontend (Vue.js)

```bash
cd appteste_app
yarn install
```

### 3. Servidor WebSocket

```bash
cd websocket-server
npm install
```

## Executando a Aplicação

### Terminal 1 - Backend Laravel
```bash
cd appteste_api
php artisan serve --port=1230
```

### Terminal 2 - Servidor WebSocket
```bash
cd websocket-server
npm start
# ou para desenvolvimento com auto-reload:
npm run dev
```

### Terminal 3 - Frontend Vue.js
```bash
cd appteste_app
yarn dev
```

## Acessando a Aplicação

- **Frontend**: http://localhost:1231
- **Backend API**: http://localhost:1230
- **WebSocket**: ws://localhost:3001

## Funcionalidades

### Autenticação
- Registro de usuários
- Login com token Sanctum
- Logout

### WebSocket
- Conexão em tempo real via Socket.io
- Lista de usuários online
- Notificações quando usuários entram/saem
- Autenticação via token Sanctum

### Dashboard
- Visualização de usuários online em tempo real
- Status de conexão WebSocket
- Interface responsiva com Tailwind CSS

## Fluxo de Autenticação

1. Usuário faz login/registro no frontend
2. Backend retorna token Sanctum
3. Frontend conecta ao WebSocket enviando o token
4. Servidor WebSocket valida token com a API Laravel
5. Conexão estabelecida e usuário aparece na lista online

## Tecnologias

- **Backend**: Laravel 10, Sanctum
- **Frontend**: Vue.js 3, Pinia, Vue Router, Tailwind CSS
- **WebSocket**: Socket.io (Node.js)
- **Autenticação**: Laravel Sanctum

## Desenvolvimento

### Adicionar novos eventos WebSocket

1. No servidor (`websocket-server/server.js`), adicione o evento:
```javascript
socket.on('meu-evento', (data) => {
  // Lógica do evento
  io.emit('resposta', data);
});
```

2. No frontend (`appteste_app/src/stores/socket.js`), escute o evento:
```javascript
socket.value.on('resposta', (data) => {
  // Processar resposta
});
```

## Troubleshooting

### Erro de conexão WebSocket
- Verifique se o servidor WebSocket está rodando na porta 3001
- Verifique se o CORS está configurado corretamente
- Verifique se o token está sendo enviado corretamente

### Erro de autenticação
- Verifique se o token Sanctum está válido
- Verifique se a API de validação está acessível
- Verifique os logs do servidor WebSocket

