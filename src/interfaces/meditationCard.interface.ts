export interface IMeditations {
  id?: number
  created_at?: Date
  updated_at?: Date
  title: string
  description: string
  duration_min: number
}

export type ResponseStatus = 'success' | 'error'

export interface IMeditationsListResponse {
  data: {
    meditations: IMeditations[]
  }
  status: ResponseStatus
}
