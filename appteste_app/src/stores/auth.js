import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { useSocketStore } from './socket'
import axios from 'axios'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null)
  const token = ref(localStorage.getItem('token') || null)
  const socketStore = useSocketStore()

  const isAuthenticated = computed(() => !!token.value && !!user.value)

  const API_URL = 'http://localhost:1230/api/v1'

  // Configurar axios com token
  if (token.value) {
    axios.defaults.headers.common['Authorization'] = `Bearer ${token.value}`
  }

  function setUser(userData) {
    user.value = userData
    localStorage.setItem('user', JSON.stringify(userData))
  }

  function setToken(tokenValue) {
    token.value = tokenValue
    localStorage.setItem('token', tokenValue)
    axios.defaults.headers.common['Authorization'] = `Bearer ${tokenValue}`
  }

  async function connectSocket() {
    if (token.value && user.value) {
      console.log('🔌 Conectando ao WebSocket com usuário:', user.value)
      await socketStore.connect(token.value, user.value)
    } else {
      console.warn('⚠️ Não foi possível conectar: token ou usuário não encontrado')
    }
  }

  async function logout() {
    // Desconectar socket
    socketStore.disconnect()
    
    // Limpar dados
    user.value = null
    token.value = null
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    delete axios.defaults.headers.common['Authorization']
  }

  // Carregar dados do localStorage ao inicializar
  const savedUser = localStorage.getItem('user')
  if (savedUser) {
    try {
      user.value = JSON.parse(savedUser)
    } catch (e) {
      console.error('Erro ao carregar usuário do localStorage:', e)
    }
  }

  return {
    user,
    token,
    isAuthenticated,
    setUser,
    setToken,
    connectSocket,
    logout
  }
})

