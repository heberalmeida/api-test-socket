# Debug - Usuários Online

## Problemas Corrigidos

1. **Servidor WebSocket**:
   - Agora filtra o próprio usuário antes de enviar a lista
   - Usa `socket.broadcast.emit` para não notificar o próprio usuário
   - Logs detalhados para debug

2. **Frontend**:
   - Logs detalhados em todos os eventos
   - Botão de reconexão no dashboard
   - Watch para monitorar mudanças na lista
   - Conexão automática ao montar o dashboard

## Como Testar

1. **Inicie todos os serviços**:
   ```bash
   # Terminal 1 - Laravel
   cd appteste_api && php artisan serve --port=1230
   
   # Terminal 2 - WebSocket
   cd websocket-server && npm start
   
   # Terminal 3 - Frontend
   cd appteste_app && yarn dev
   ```

2. **Abra duas janelas do navegador**:
   - Janela 1: http://localhost:1231
   - Janela 2: http://localhost:1231 (modo anônimo ou outro navegador)

3. **Faça login/registro em ambas**:
   - Cada usuário deve aparecer na lista do outro
   - Verifique o console do navegador para logs

4. **Verifique os logs**:
   - Console do navegador (F12)
   - Terminal do servidor WebSocket

## Logs Esperados

### Servidor WebSocket:
```
✅ Usuário conectado: { userId: 1, name: 'João', ... }
📋 Enviando lista de usuários online: 0 usuários
👥 Total de usuários online: 1
```

### Frontend (Console):
```
✅ Conectado ao WebSocket
📋 Recebida lista de usuários online: [...]
👥 Usuários online atualizados: 1
➕ Novo usuário online: { userId: 2, name: 'Maria', ... }
```

## Troubleshooting

### Se não aparecer usuários:
1. Verifique se o servidor WebSocket está rodando na porta 3001
2. Verifique se o CORS está configurado corretamente
3. Abra o console do navegador e verifique os logs
4. Verifique se o token está sendo enviado corretamente
5. Teste com dois navegadores diferentes (ou modo anônimo)

### Se aparecer erro de conexão:
1. Verifique se a API Laravel está rodando na porta 1230
2. Verifique se o endpoint `/api/v1/validate-token` está funcionando
3. Teste manualmente: `curl http://localhost:1230/api/v1/validate-token?token=SEU_TOKEN`

