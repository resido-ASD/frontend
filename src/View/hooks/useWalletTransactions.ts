import { useCallback, useEffect, useState } from 'react'
import { financialService } from '@/Infrastructure/Services/FinancialService'
import { GetBuildingWalletsUseCase } from '@/Application/UseCases/GetBuildingWalletsUseCase'
import type { WalletTransaction } from '@/Domain/Entities/WalletTransaction'

const getBuildingWalletsUseCase = new GetBuildingWalletsUseCase(financialService)

export function useWalletTransactions(enabled = true) {
  const [transactions, setTransactions] = useState<WalletTransaction[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchTransactions = useCallback(async () => {
    setIsLoading(true)
    setError(null)

    try {
      const wallets = await getBuildingWalletsUseCase.execute()
      if (wallets.length === 0) {
        setTransactions([])
        return
      }
      const result = await financialService.getBuildingWalletTransactions(wallets[0].buildingId)
      setTransactions(result)
    } catch {
      setError('Unable to load wallet transactions.')
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    if (!enabled) return
    void fetchTransactions()
  }, [enabled, fetchTransactions])

  useEffect(() => {
    if (!enabled) return
    const handler = () => void fetchTransactions()
    window.addEventListener('building-wallet-updated', handler)
    return () => window.removeEventListener('building-wallet-updated', handler)
  }, [enabled, fetchTransactions])

  return { transactions, isLoading, error, refetch: fetchTransactions }
}
