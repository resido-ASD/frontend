import { useCallback, useEffect, useState } from 'react'
import type { ChargeItem } from '@/Domain/Entities/Charge'
import { GetChargesUseCase } from '@/Application/UseCases/GetChargesUseCase'
import { PayChargeUseCase } from '@/Application/UseCases/PayChargeUseCase'
import { chargeService } from '@/Infrastructure/Services/ChargeService'
import { useUnpaidChargesStore } from '@/stores/unpaidCharges'

const getChargesUseCase = new GetChargesUseCase(chargeService)
const payChargeUseCase = new PayChargeUseCase(chargeService)

const getErrorMessage = (error: unknown): string => {
  if (error instanceof Error && error.message) {
    return error.message
  }

  return 'Unable to load unit charges.'
}

export function useCharges() {
  const [charges, setCharges] = useState<ChargeItem[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isPaying, setIsPaying] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const setCount = useUnpaidChargesStore((s) => s.setCount)

  const fetchCharges = useCallback(async () => {
    setIsLoading(true)
    setError(null)

    try {
      const result = await getChargesUseCase.executeForCurrentUnit()
      setCharges(result)
      setCount(result.filter((c) => c.status === 'unpaid' && c.payment_method !== 'monthly_charge').length)
    } catch (chargeError: unknown) {
      setError(getErrorMessage(chargeError))
    } finally {
      setIsLoading(false)
    }
  }, [])

  const payCharge = useCallback(async (chargeId: number) => {
    setIsPaying(true)
    try {
      await payChargeUseCase.payAsResident(chargeId, true)
      window.dispatchEvent(new Event('wallet-updated'))
      await fetchCharges()
    } finally {
      setIsPaying(false)
    }
  }, [fetchCharges])

  useEffect(() => {
    void fetchCharges()
  }, [fetchCharges])

  return {
    charges,
    isLoading,
    isPaying,
    error,
    refetch: fetchCharges,
    payCharge,
  }
}
