export interface ChargeItem {
  id: number
  title: string
  amount: number
  payment_method: string
  service_request_id: number | null
  period_label: string
  period_status: string
  unit_id: number
  unit_number: string
  status: 'unpaid' | 'paid'
  paid_at: string | null
  created_at: string
}