export interface ApiWorkReport {
  id: number
  service_request_id: number
  worker_id: number
  amount: number
  description: string
  submitted_at: string
  created_at: string
}