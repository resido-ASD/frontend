import type { WalletTransaction } from '@/Domain/Entities/WalletTransaction'

export function useWalletTransactions(_enabled = true) {
  return { transactions: [] as WalletTransaction[], isLoading: false, error: null as string | null, refetch: () => {} }
}
