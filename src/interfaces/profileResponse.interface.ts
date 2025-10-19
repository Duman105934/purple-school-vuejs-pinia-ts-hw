export interface IRegistrationResponse {
  user: {
    email: string
    id: number
    last_login_at: Date
    username: string
  }
}
