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