const { Server } = require('socket.io');
const http = require('http');
const https = require('https');

const server = http.createServer();
const io = new Server(server, {
  cors: {
    origin: "http://localhost:1231",
    methods: ["GET", "POST"],
    credentials: true
  }
});

// Armazenar usuários online
const onlineUsers = new Map(); // socketId -> { userId, name, email }

// Função para validar token com Laravel
async function validateToken(token) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'localhost',
      port: 1230,
      path: '/api/v1/validate-token?token=' + encodeURIComponent(token),
      method: 'GET',
      headers: {
        'Accept': 'application/json'
      }
    };

    const req = http.request(options, (res) => {
      let data = '';

      res.on('data', (chunk) => {
        data += chunk;
      });

      res.on('end', () => {
        try {
          const response = JSON.parse(data);
          if (response.valid && response.user) {
            resolve(response.user);
          } else {
            reject(new Error('Token inválido'));
          }
        } catch (error) {
          reject(new Error('Erro ao processar resposta'));
        }
      });
    });

    req.on('error', (error) => {
      reject(error);
    });

    req.end();
  });
}

// Middleware de autenticação
io.use(async (socket, next) => {
  const token = socket.handshake.auth.token;
  
  if (!token) {
    return next(new Error('Token não fornecido'));
  }

  try {
    const user = await validateToken(token);
    socket.userId = user.id;
    socket.userName = user.name;
    socket.userEmail = user.email;
    next();
  } catch (error) {
    console.error('Erro na autenticação:', error.message);
    next(new Error('Token inválido'));
  }
});

io.on('connection', (socket) => {
  console.log('✅ Usuário conectado:', {
    userId: socket.userId,
    name: socket.userName,
    email: socket.userEmail,
    socketId: socket.id
  });

  // Adicionar usuário à lista de online
  const currentUser = {
    userId: socket.userId,
    name: socket.userName,
    email: socket.userEmail,
    socketId: socket.id
  };
  
  onlineUsers.set(socket.id, currentUser);

  // Enviar lista de usuários online para o novo cliente (excluindo ele mesmo)
  const allUsers = Array.from(onlineUsers.values());
  // Garantir comparação correta de IDs (pode ser string ou number)
  const otherUsers = allUsers.filter(u => String(u.userId) !== String(socket.userId));
  console.log('📋 Enviando lista de usuários online:', otherUsers.length, 'usuários');
  console.log('📋 Lista completa:', allUsers.map(u => ({ id: u.userId, name: u.name })));
  socket.emit('users:list', otherUsers);

  // Notificar todos os outros clientes sobre o novo usuário online
  socket.broadcast.emit('user:online', {
    userId: socket.userId,
    name: socket.userName,
    email: socket.userEmail
  });

  console.log('👥 Total de usuários online:', onlineUsers.size);

  // Desconexão
  socket.on('disconnect', () => {
    console.log('❌ Usuário desconectado:', socket.userId);
    
    const user = onlineUsers.get(socket.id);
    if (user) {
      onlineUsers.delete(socket.id);
      
      // Notificar todos sobre o usuário que saiu
      socket.broadcast.emit('user:offline', {
        userId: user.userId
      });
      
      console.log('👥 Total de usuários online:', onlineUsers.size);
    }
  });

  // Evento de ping para manter conexão
  socket.on('ping', () => {
    socket.emit('pong');
  });
});

const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
  console.log(`🚀 Servidor WebSocket rodando na porta ${PORT}`);
});

