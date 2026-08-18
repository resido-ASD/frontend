import { useCallback, useEffect, useState } from 'react'
import { financialService } from '@/Infrastructure/Services/FinancialService'
import { GetBuildingWalletsUseCase } from '@/Application/UseCases/GetBuildingWalletsUseCase'
import type { BuildingWallet } from '@/Domain/Entities/BuildingWallet'

const getBuildingWalletsUseCase = new GetBuildingWalletsUseCase(financialService)

export function useWallet(enabled = true) {
  const [wallets, setWallets] = useState<BuildingWallet[]>([])
  const [totalBalance, setTotalBalance] = useState(0)
  const [isLoading, setIsLoading] = useState(false)

  const fetchWallets = useCallback(async () => {
    setIsLoading(true)
    try {
      const result = await getBuildingWalletsUseCase.execute()
      setWallets(result)
      setTotalBalance(result.reduce((sum, wallet) => sum + wallet.balance, 0))
    } catch {
      
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    if (!enabled) return
    void fetchWallets()
  }, [enabled, fetchWallets])

  useEffect(() => {
    if (!enabled) return
    const handler = () => void fetchWallets()
    window.addEventListener('building-wallet-updated', handler)
    return () => window.removeEventListener('building-wallet-updated', handler)
  }, [enabled, fetchWallets])

  return { wallets, totalBalance, isLoading, refetch: fetchWallets }
}
