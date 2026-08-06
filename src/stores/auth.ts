import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { AuthUser } from '@/types/user'
import { loginWithGoogle, logout as firebaseLogout, watchAuthState } from '@/services/firebase'

export const useAuthStore = defineStore('auth', () => {
  const user = ref<AuthUser | null>(null)
  const isLoading = ref(true)
  const error = ref<string | null>(null)
  let unsubscribe: (() => void) | null = null
  // autenticado
  // function init() {
  //   if (unsubscribe) return
  //   // MODO TESTE — não usar em produção
  //   user.value = {
  //     uid: 'test-uid',
  //     nome: 'Vendedor Teste',
  //     email: 'teste@rotapro.dev',
  //   }
  //   isLoading.value = false

  //   // linhas originais comentadas:
  //   // unsubscribe = watchAuthState((current) => {
  //   //   user.value = current
  //   //   isLoading.value = false
  //   // })
  // }

  function init() {
    if (unsubscribe) return
    unsubscribe = watchAuthState((current) => {
      user.value = current
      isLoading.value = false
    })
  }

  async function login() {
    error.value = null
    try {
      user.value = await loginWithGoogle()
    } catch (err) {
      if (err instanceof Error && err.message === 'EMAIL_NAO_AUTORIZADO') {
        error.value = 'Este e-mail não tem acesso ao RotaPro.'
    } else {
      error.value = 'Não foi possível entrar com o Google. Tente novamente.'
    }
      throw err
    }
  }

  async function logout() {
    await firebaseLogout()
    user.value = null
  }

  return { user, isLoading, error, init, login, logout }
})
