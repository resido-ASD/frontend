export interface ChargeItem {
  id: number
  title: string
  amount: number
  payment_method: string
  service_request_id: number | null
  period_label: string
  created_at: string
}