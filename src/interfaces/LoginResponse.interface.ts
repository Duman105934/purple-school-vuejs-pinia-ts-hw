export interface ILoginResponse {
  token: string
  user: {
    id: number
    username: string
    email: string
  }
}

export interface IRegistrationResponse {
    id: number
    username: string
    email: string
}

export interface IApiEnvelope<T> {
  data: T
  message: string
  status: 'success' | 'error'
}