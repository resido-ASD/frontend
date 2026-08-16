export interface UnitAllocation {
  unitId: number
  unitNumber: string
  amount: number
}

export interface SettlementPreview {
  serviceRequestId: number
  amount: number
  paymentMethod: string
  billingPeriodId: number | null
  billingPeriodLabel: string | null
  allocations: UnitAllocation[]
  walletBalance: number
  walletBalanceAfter: number
  canSettle: boolean
}

export interface SettlementResult {
  id: number
  serviceRequestId: number
  amount: number
  paymentMethod: string
  billingPeriodId: number | null
  settledById: number
  settledAt: string
  createdAt: string
}