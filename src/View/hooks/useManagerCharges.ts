import { useCallback, useEffect, useState } from 'react'
import type { ChargeItem } from '@/Domain/Entities/Charge'
import { GetChargesUseCase } from '@/Application/UseCases/GetChargesUseCase'
import { PayChargeUseCase } from '@/Application/UseCases/PayChargeUseCase'
import { chargeService } from '@/Infrastructure/Services/ChargeService'
import { financialService } from '@/Infrastructure/Services/FinancialService'

const getChargesUseCase = new GetChargesUseCase(chargeService)
const payChargeUseCase = new PayChargeUseCase(chargeService)

const getErrorMessage = (error: unknown): string => {
  if (error instanceof Error && error.message) {
    return error.message
  }

  return 'Unable to load building charges.'
}

export function useManagerCharges() {
  const [charges, setCharges] = useState<ChargeItem[]>([])
  const [buildingId, setBuildingId] = useState<number | null>(null)
  const [buildingName, setBuildingName] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isMarkingPaid, setIsMarkingPaid] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchCharges = useCallback(async () => {
    setIsLoading(true)
    setError(null)

    try {
      const wallets = await financialService.getBuildingWallets()
      if (wallets.length === 0) {
        setCharges([])
        setError('No building found for this manager.')
        return
      }

      const id = wallets[0].buildingId
      setBuildingId(id)
      setBuildingName(wallets[0].buildingName)

      const result = await getChargesUseCase.executeForBuilding(id)
      setCharges(result)
    } catch (chargeError: unknown) {
      setError(getErrorMessage(chargeError))
    } finally {
      setIsLoading(false)
    }
  }, [])

  const markPaid = useCallback(async (chargeId: number) => {
    setIsMarkingPaid(true)
    try {
      await payChargeUseCase.markPaidAsManager(chargeId)
      await fetchCharges()
    } finally {
      setIsMarkingPaid(false)
    }
  }, [fetchCharges])

  useEffect(() => {
    void fetchCharges()
  }, [fetchCharges])

  return {
    charges,
    buildingId,
    buildingName,
    isLoading,
    isMarkingPaid,
    error,
    refetch: fetchCharges,
    markPaid,
  }
}
