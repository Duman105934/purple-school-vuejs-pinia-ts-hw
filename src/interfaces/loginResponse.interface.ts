export interface ILoginResponse {
  token: string
  user: {
    id: number
    username: string
    email: string
  }
}