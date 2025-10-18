import type { ResponseStatus } from '@/interfaces/types/responseStatusType.ts'

export interface IMeditations {
  id?: number
  created_at?: Date
  updated_at?: Date
  title: string
  description: string
  duration_min: number
}

export interface IMeditationsListResponse {
  data: {
    meditations: IMeditations[]
  }
  status: ResponseStatus
}
