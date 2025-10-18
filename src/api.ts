import axios from 'axios'

export const API_ROUTES = {
  meditations: 'meditations',
  statistic: 'stats',
  profile: 'profile',
  register: 'auth/register',
  login: 'auth/login',
}

export const http = axios.create({
  baseURL: 'http://localhost:3000/api/',
  timeout: 10000,
})
