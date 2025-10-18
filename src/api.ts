import axios from 'axios'
import { useAuthStore } from '@/stores/auth.store.ts'

export const API_ROUTES = {
  meditations: 'meditations',
  statistic: 'stats',
  profile: 'profile',
  auth: {
    login: 'auth/login',
    register: 'auth/register',
  },
}

export function client() {
  const authStore = useAuthStore()
  const token = authStore.getToken

  return axios.create({
    baseURL: 'http://localhost:3000/api/',
    timeout: 10000,
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  })
}
