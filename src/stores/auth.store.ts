import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { API_ROUTES, client } from '@/api.ts'
import type {
  ILoginResponse,
} from '@/interfaces/loginResponse.interface.ts'
import type { IApiEnvelope } from '@/interfaces/apiEnvelop.interface.ts'
import type { IRegistrationResponse } from '@/interfaces/registrationResponse.interface.ts'

// Наименования ключа в localstorage
const TOKEN_STORE_KEY = 'token_store'

export const useAuthStore = defineStore('auth', () => {
  //-- LOGIN --//
  const token = ref<string>()
  const initialValue = localStorage.getItem(TOKEN_STORE_KEY)

  // Если после обновления сбросился присвоить из localstorage
  if (initialValue) {
    token.value = initialValue
  }

  function setToken(newToken: string) {
    token.value = newToken
    localStorage.setItem(TOKEN_STORE_KEY, newToken)
  }

  function clearToken() {
    token.value = undefined
    localStorage.removeItem(TOKEN_STORE_KEY)
  }

  const getToken = computed(() => token.value)

  async function login(username: string, password: string) {
    const { data } = await client().post<IApiEnvelope<ILoginResponse>>(API_ROUTES.auth.login, {
      username,
      password,
    })
    setToken(data.data.token)
  }

  //-- REGISTRATION --//
  async function registration(email: string, username: string, password: string) {
    const { data } = await client().post<IApiEnvelope<IRegistrationResponse>>(
      API_ROUTES.auth.register,
      {
        email,
        username,
        password,
      },
    )
    if (data.status == 'success') {
      await login(username, password)
    }
  }

  return { getToken, login, clearToken, registration }
})
