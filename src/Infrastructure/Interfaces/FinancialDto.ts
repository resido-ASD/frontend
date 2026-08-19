export interface ApiUnitAllocation {
  unit_id: number
  unit_number: string
  amount: number
}

export interface ApiSettlementPreview {
  service_request_id: number
  amount: number
  payment_method: string
  billing_period_id: number | null
  billing_period_label: string | null
  allocations: ApiUnitAllocation[]
  wallet_balance: number
  wallet_balance_after: number
  can_settle: boolean
}

export interface ApiServiceCost {
  id: number
  service_request_id: number
  amount: number
  payment_method: string
  billing_period_id: number | null
  settled_by_id: number
  settled_at: string
  created_at: string
}

export interface ApiBuildingWallet {
  building_id: number
  building_name: string
  balance: number
}

export interface ApiUserWallet {
  user_id: number
  balance: number
}

export interface ApiWalletCreditInput {
  amount: number
  description?: string
}

export interface ApiResidentCharge {
  id: number
  title: string
  amount: number
  payment_method: string
  service_request_id: number | null
  period_label: string
  period_status: string
  unit_id: number
  unit_number: string
  status: string
  paid_at: string | null
  created_at: string
}

export interface ApiChargePaymentResponse {
  id: number
  reference: string
  provider: string
  amount: number
  paid_at: string
  charge: ApiResidentCharge
}

export interface ApiWalletTransaction {
  id: number
  transaction_type: string
  amount: number
  balance_after: number
  description: string
  service_request_title: string | null
  created_at: string
}

export interface ApiMonthlyChargeCreate {
  amount: string
  title: string
  billing_period_id?: number
  unit_ids?: number[]
}

export interface ApiMonthlyChargeResult {
  id: number
  unit_id: number
  billing_period_id: number
  title: string
  amount: string
  payment_method: string
  status: string
  created_at: string
}