export interface WalletTransaction {
  id: number
  transactionType: string
  amount: number
  balanceAfter: number
  description: string
  serviceRequestTitle: string | null
  createdAt: string
}
