<template>
  <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-500 to-purple-600 py-12 px-4 sm:px-6 lg:px-8">
    <div class="bg-white rounded-lg shadow-xl p-8 w-full max-w-md">
      <div class="text-center mb-8">
        <h1 class="text-3xl font-bold text-gray-800 mb-2">Criar Conta</h1>
        <p class="text-gray-600 text-sm">Preencha os dados para se registrar</p>
      </div>
      
      <form @submit.prevent="handleRegister" class="space-y-5">
        <!-- Mensagem de Erro -->
        <div v-if="error" class="bg-red-50 border-l-4 border-red-500 text-red-700 p-4 rounded">
          <div class="flex">
            <div class="flex-shrink-0">
              <svg class="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd" />
              </svg>
            </div>
            <div class="ml-3">
              <p class="text-sm font-medium">{{ error }}</p>
            </div>
          </div>
        </div>

        <!-- Mensagem de Sucesso -->
        <div v-if="success" class="bg-green-50 border-l-4 border-green-500 text-green-700 p-4 rounded">
          <div class="flex">
            <div class="flex-shrink-0">
              <svg class="h-5 w-5 text-green-400" viewBox="0 0 20 20" fill="currentColor">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
              </svg>
            </div>
            <div class="ml-3">
              <p class="text-sm font-medium">{{ success }}</p>
            </div>
          </div>
        </div>

        <!-- Nome -->
        <div>
          <label class="block text-gray-700 text-sm font-semibold mb-2" for="name">
            Nome Completo
          </label>
          <input
            id="name"
            v-model="form.name"
            type="text"
            required
            :class="[
              'shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500 transition',
              errors.name ? 'border-red-500' : 'border-gray-300'
            ]"
            placeholder="João Silva"
            @blur="validateName"
          />
          <p v-if="errors.name" class="mt-1 text-xs text-red-600">{{ errors.name }}</p>
        </div>

        <!-- Email -->
        <div>
          <label class="block text-gray-700 text-sm font-semibold mb-2" for="email">
            Email
          </label>
          <input
            id="email"
            v-model="form.email"
            type="email"
            required
            :class="[
              'shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500 transition',
              errors.email ? 'border-red-500' : 'border-gray-300'
            ]"
            placeholder="seu@email.com"
            @blur="validateEmail"
          />
          <p v-if="errors.email" class="mt-1 text-xs text-red-600">{{ errors.email }}</p>
        </div>

        <!-- Senha -->
        <div>
          <label class="block text-gray-700 text-sm font-semibold mb-2" for="password">
            Senha
          </label>
          <div class="relative">
            <input
              id="password"
              v-model="form.password"
              :type="showPassword ? 'text' : 'password'"
              required
              minlength="6"
              :class="[
                'shadow appearance-none border rounded w-full py-3 px-4 pr-10 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500 transition',
                errors.password ? 'border-red-500' : 'border-gray-300'
              ]"
              placeholder="Mínimo 6 caracteres"
              @blur="validatePassword"
            />
            <button
              type="button"
              @click="showPassword = !showPassword"
              class="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
            >
              <svg v-if="showPassword" class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
              </svg>
              <svg v-else class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            </button>
          </div>
          <p v-if="errors.password" class="mt-1 text-xs text-red-600">{{ errors.password }}</p>
          <p v-else class="mt-1 text-xs text-gray-500">A senha deve ter no mínimo 6 caracteres</p>
        </div>

        <!-- Confirmação de Senha -->
        <div>
          <label class="block text-gray-700 text-sm font-semibold mb-2" for="password_confirmation">
            Confirmar Senha
          </label>
          <div class="relative">
            <input
              id="password_confirmation"
              v-model="form.password_confirmation"
              :type="showPasswordConfirmation ? 'text' : 'password'"
              required
              :class="[
                'shadow appearance-none border rounded w-full py-3 px-4 pr-10 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500 transition',
                errors.password_confirmation ? 'border-red-500' : 'border-gray-300'
              ]"
              placeholder="Digite a senha novamente"
              @blur="validatePasswordConfirmation"
            />
            <button
              type="button"
              @click="showPasswordConfirmation = !showPasswordConfirmation"
              class="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
            >
              <svg v-if="showPasswordConfirmation" class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
              </svg>
              <svg v-else class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            </button>
          </div>
          <p v-if="errors.password_confirmation" class="mt-1 text-xs text-red-600">{{ errors.password_confirmation }}</p>
        </div>

        <!-- Botão de Submit -->
        <button
          type="submit"
          :disabled="loading || !isFormValid"
          class="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold py-3 px-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-[1.02] active:scale-[0.98]"
        >
          <span v-if="loading" class="flex items-center justify-center">
            <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Criando conta...
          </span>
          <span v-else>Criar Conta</span>
        </button>
      </form>

      <div class="mt-6 text-center">
        <p class="text-sm text-gray-600">
          Já tem uma conta?
          <router-link to="/login" class="font-semibold text-blue-600 hover:text-blue-800 transition">
            Faça login aqui
          </router-link>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import axios from 'axios'

const router = useRouter()
const authStore = useAuthStore()

const form = ref({
  name: '',
  email: '',
  password: '',
  password_confirmation: ''
})

const errors = ref({})
const loading = ref(false)
const error = ref('')
const success = ref('')
const showPassword = ref(false)
const showPasswordConfirmation = ref(false)

const API_URL = 'http://localhost:1230/api/v1'

// Validação do formulário
const isFormValid = computed(() => {
  return form.value.name &&
         form.value.email &&
         form.value.password &&
         form.value.password_confirmation &&
         form.value.password === form.value.password_confirmation &&
         form.value.password.length >= 6 &&
         !errors.value.name &&
         !errors.value.email &&
         !errors.value.password &&
         !errors.value.password_confirmation
})

// Validações individuais
const validateName = () => {
  if (!form.value.name) {
    errors.value.name = 'O nome é obrigatório'
  } else if (form.value.name.length < 3) {
    errors.value.name = 'O nome deve ter pelo menos 3 caracteres'
  } else {
    delete errors.value.name
  }
}

const validateEmail = () => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!form.value.email) {
    errors.value.email = 'O email é obrigatório'
  } else if (!emailRegex.test(form.value.email)) {
    errors.value.email = 'Digite um email válido'
  } else {
    delete errors.value.email
  }
}

const validatePassword = () => {
  if (!form.value.password) {
    errors.value.password = 'A senha é obrigatória'
  } else if (form.value.password.length < 6) {
    errors.value.password = 'A senha deve ter no mínimo 6 caracteres'
  } else {
    delete errors.value.password
  }
  
  // Revalidar confirmação se já foi preenchida
  if (form.value.password_confirmation) {
    validatePasswordConfirmation()
  }
}

const validatePasswordConfirmation = () => {
  if (!form.value.password_confirmation) {
    errors.value.password_confirmation = 'Confirme sua senha'
  } else if (form.value.password !== form.value.password_confirmation) {
    errors.value.password_confirmation = 'As senhas não coincidem'
  } else {
    delete errors.value.password_confirmation
  }
}

const handleRegister = async () => {
  // Limpar mensagens anteriores
  error.value = ''
  success.value = ''
  errors.value = {}

  // Validar todos os campos
  validateName()
  validateEmail()
  validatePassword()
  validatePasswordConfirmation()

  // Se houver erros de validação, não prosseguir
  if (Object.keys(errors.value).length > 0) {
    error.value = 'Por favor, corrija os erros no formulário'
    return
  }

  loading.value = true

  try {
    const response = await axios.post(`${API_URL}/register`, {
      name: form.value.name,
      email: form.value.email,
      password: form.value.password
    })
    
    success.value = 'Conta criada com sucesso! Redirecionando...'
    
    // Salvar token e usuário
    authStore.setUser(response.data.user)
    authStore.setToken(response.data.token)
    
    // Aguardar um pouco para mostrar mensagem de sucesso
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // Conectar ao WebSocket
    await authStore.connectSocket()
    
    // Redirecionar para dashboard
    router.push('/dashboard')
  } catch (err) {
    // Tratar erros de validação do backend
    if (err.response?.status === 422) {
      const validationErrors = err.response.data.errors || {}
      Object.keys(validationErrors).forEach(key => {
        errors.value[key] = Array.isArray(validationErrors[key]) 
          ? validationErrors[key][0] 
          : validationErrors[key]
      })
      error.value = 'Por favor, corrija os erros no formulário'
    } else {
      error.value = err.response?.data?.message || 'Erro ao criar conta. Tente novamente.'
    }
  } finally {
    loading.value = false
  }
}
</script>

