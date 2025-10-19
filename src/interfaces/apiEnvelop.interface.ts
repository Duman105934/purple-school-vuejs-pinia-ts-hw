export interface IApiEnvelope<T> {
  data: T
  message?: string
  status: 'success' | 'error'
}