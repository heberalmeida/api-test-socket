# Servidor WebSocket - Socket.io

Servidor WebSocket para gerenciar conexões em tempo real e usuários online.

## Instalação

```bash
cd websocket-server
npm install
```

## Execução

### Desenvolvimento
```bash
npm run dev
```

### Produção
```bash
npm start
```

O servidor irá rodar na porta **3001** por padrão.

## Configuração

- Porta: Definida pela variável de ambiente `PORT` (padrão: 3001)
- CORS: Configurado para aceitar conexões de `http://localhost:1231`
- Autenticação: Valida tokens do Laravel Sanctum via API

## Eventos

### Cliente → Servidor
- `ping`: Mantém a conexão ativa

### Servidor → Cliente
- `users:list`: Lista completa de usuários online
- `user:online`: Notifica quando um usuário entra
- `user:offline`: Notifica quando um usuário sai
- `pong`: Resposta ao ping

