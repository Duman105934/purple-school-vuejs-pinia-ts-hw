import type { ResponseStatus } from '@/interfaces/types/responseStatusType.ts'

export interface IStats {
  id?: number
  created_at?: Date
  updated_at?: Date
  user_id: number
  date: string
  duration_min: number
  feeling_calm: number
  feeling_relax: number
  feeling_focus: number
  feeling_anxiety: number
}

export interface ISummaryStats {
  total_minutes: number
  total_calm: number
  total_focus: number
  total_relax: number
  total_anxiety: number
}

export interface IStatCardStyle {
  alias: string
  bgColor: string
  cloudColor: string
  label: string
}

export interface IStatsDataResponse {
  data: {
    stats: IStats[]
    summary: ISummaryStats
  }
  status: ResponseStatus
}
