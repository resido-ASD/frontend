import { useCallback, useEffect, useState } from 'react'
import { financialService } from '@/Infrastructure/Services/FinancialService'
import { GetPersonalWalletUseCase } from '@/Application/UseCases/GetPersonalWalletUseCase'

const getPersonalWalletUseCase = new GetPersonalWalletUseCase(financialService)

export function usePersonalWallet(enabled = true) {
  const [balance, setBalance] = useState(0)
  const [isLoading, setIsLoading] = useState(false)

  const fetchBalance = useCallback(async () => {
    setIsLoading(true)
    try {
      const result = await getPersonalWalletUseCase.execute()
      setBalance(result.balance)
    } catch {
      
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    if (!enabled) return
    void fetchBalance()
  }, [enabled, fetchBalance])

  useEffect(() => {
    if (!enabled) return
    const handler = () => void fetchBalance()
    window.addEventListener('wallet-updated', handler)
    return () => window.removeEventListener('wallet-updated', handler)
  }, [enabled, fetchBalance])

  return { balance, isLoading, refetch: fetchBalance }
}
