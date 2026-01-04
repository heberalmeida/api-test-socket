<template>
  <div class="min-h-screen bg-gray-100">
    <!-- Header -->
    <header class="bg-white shadow">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <h1 class="text-2xl font-bold text-gray-800">Dashboard</h1>
        <div class="flex items-center gap-4">
          <span class="text-gray-600">Olá, {{ authStore.user?.name }}</span>
          <button
            @click="handleLogout"
            class="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded"
          >
            Sair
          </button>
        </div>
      </div>
    </header>

    <!-- Main Content -->
    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <!-- Status de Conexão -->
      <div class="mb-6">
        <div class="bg-white rounded-lg shadow p-4">
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-2">
              <div
                :class="[
                  'w-3 h-3 rounded-full animate-pulse',
                  socketStore.isConnected ? 'bg-green-500' : 'bg-red-500'
                ]"
              ></div>
              <span class="text-gray-700 font-medium">
                {{ socketStore.isConnected ? 'Conectado ao WebSocket' : 'Desconectado' }}
              </span>
            </div>
            <div class="flex items-center gap-4">
              <div class="text-sm text-gray-500">
                Você: {{ authStore.user?.name }} (ID: {{ authStore.user?.id }})
              </div>
              <button
                v-if="!socketStore.isConnected"
                @click="reconnectSocket"
                class="bg-blue-500 hover:bg-blue-700 text-white text-sm font-bold py-2 px-4 rounded"
              >
                Reconectar
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Usuários Online -->
      <div class="bg-white rounded-lg shadow">
        <div class="px-6 py-4 border-b border-gray-200">
          <h2 class="text-xl font-semibold text-gray-800">
            Usuários Online ({{ socketStore.onlineUsers.length }})
          </h2>
        </div>
        
        <div class="p-6">
          <div v-if="socketStore.onlineUsers.length === 0" class="text-center py-8 text-gray-500">
            Nenhum usuário online no momento
          </div>
          
          <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div
              v-for="user in socketStore.onlineUsers"
              :key="user.userId"
              class="bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg p-4 border border-blue-200 hover:shadow-md transition-shadow"
            >
              <div class="flex items-center gap-3">
                <div class="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                  {{ user.name?.charAt(0).toUpperCase() || 'U' }}
                </div>
                <div class="flex-1">
                  <h3 class="font-semibold text-gray-800">{{ user.name }}</h3>
                  <p class="text-sm text-gray-600">{{ user.email }}</p>
                </div>
                <div class="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { onMounted, onUnmounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { useSocketStore } from '../stores/socket'

const router = useRouter()
const authStore = useAuthStore()
const socketStore = useSocketStore()

const handleLogout = async () => {
  await authStore.logout()
  router.push('/login')
}

const reconnectSocket = async () => {
  console.log('🔄 Tentando reconectar ao WebSocket...')
  if (authStore.token && authStore.user) {
    await authStore.connectSocket()
  } else {
    console.error('❌ Token ou usuário não encontrado')
  }
}

// Conectar ao socket quando o componente for montado
onMounted(async () => {
  if (!authStore.isAuthenticated) {
    router.push('/login')
    return
  }

  console.log('📊 Dashboard montado. Status:', {
    isAuthenticated: authStore.isAuthenticated,
    hasToken: !!authStore.token,
    hasUser: !!authStore.user,
    isConnected: socketStore.isConnected,
    onlineUsers: socketStore.onlineUsers.length
  })

  // Se não estiver conectado, conectar
  if (!socketStore.isConnected && authStore.token && authStore.user) {
    console.log('🔄 Conectando ao WebSocket no Dashboard...')
    await authStore.connectSocket()
  } else if (socketStore.isConnected) {
    console.log('✅ Já conectado ao WebSocket')
  } else {
    console.warn('⚠️ Não foi possível conectar ao WebSocket')
  }
})

// Watch para debug
watch(() => socketStore.onlineUsers, (newUsers) => {
  console.log('👥 Lista de usuários online atualizada:', newUsers.length, 'usuários')
}, { deep: true })

watch(() => socketStore.isConnected, (connected) => {
  console.log('🔌 Status de conexão:', connected ? 'Conectado' : 'Desconectado')
})
</script>

