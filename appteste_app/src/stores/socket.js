import { defineStore } from 'pinia'
import { ref } from 'vue'
import { io } from 'socket.io-client'

export const useSocketStore = defineStore('socket', () => {
  const socket = ref(null)
  const isConnected = ref(false)
  const onlineUsers = ref([])

  async function connect(token, user) {
    if (socket.value?.connected) {
      return
    }

    socket.value = io('http://localhost:3001', {
      auth: {
        token: token
      },
      transports: ['websocket', 'polling']
    })

    socket.value.on('connect', () => {
      console.log('✅ Conectado ao WebSocket')
      isConnected.value = true
    })

    socket.value.on('disconnect', () => {
      console.log('❌ Desconectado do WebSocket')
      isConnected.value = false
    })

    socket.value.on('connect_error', (error) => {
      console.error('❌ Erro de conexão:', error)
      isConnected.value = false
    })

    // Receber lista de usuários online
    socket.value.on('users:list', (users) => {
      console.log('📋 Recebida lista de usuários online:', users)
      // A lista já vem filtrada do servidor (sem o usuário atual)
      onlineUsers.value = users || []
      console.log('👥 Usuários online atualizados:', onlineUsers.value.length)
    })

    // Usuário entrou online
    socket.value.on('user:online', (userData) => {
      console.log('➕ Novo usuário online:', userData)
      // Verificar se já existe na lista (comparar como string para evitar problemas de tipo)
      const exists = onlineUsers.value.find(u => String(u.userId) === String(userData.userId))
      if (!exists) {
        onlineUsers.value.push(userData)
        console.log('✅ Usuário adicionado à lista. Total:', onlineUsers.value.length)
      } else {
        console.log('⚠️ Usuário já está na lista')
      }
    })

    // Usuário saiu offline
    socket.value.on('user:offline', (userData) => {
      console.log('➖ Usuário offline:', userData)
      const beforeCount = onlineUsers.value.length
      // Comparar como string para evitar problemas de tipo
      onlineUsers.value = onlineUsers.value.filter(u => String(u.userId) !== String(userData.userId))
      const afterCount = onlineUsers.value.length
      console.log(`👥 Usuário removido. Antes: ${beforeCount}, Depois: ${afterCount}`)
    })

    // Ping/Pong para manter conexão
    setInterval(() => {
      if (socket.value?.connected) {
        socket.value.emit('ping')
      }
    }, 30000)
  }

  function disconnect() {
    if (socket.value) {
      socket.value.disconnect()
      socket.value = null
      isConnected.value = false
      onlineUsers.value = []
    }
  }

  return {
    socket,
    isConnected,
    onlineUsers,
    connect,
    disconnect
  }
})

