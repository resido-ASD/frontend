import { useCallback, useEffect, useState } from 'react'
import type { ChargeItem } from '@/Domain/Entities/Charge'
import { GetChargesUseCase } from '@/Application/UseCases/GetChargesUseCase'
import { chargeService } from '@/Infrastructure/Services/ChargeService'

const getChargesUseCase = new GetChargesUseCase(chargeService)

const getErrorMessage = (error: unknown): string => {
  if (error instanceof Error && error.message) {
    return error.message
  }

  return 'Unable to load unit charges.'
}

export function useCharges() {
  const [charges, setCharges] = useState<ChargeItem[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchCharges = useCallback(async () => {
    setIsLoading(true)
    setError(null)

    try {
      const result = await getChargesUseCase.execute()
      setCharges(result)
    } catch (chargeError: unknown) {
      setError(getErrorMessage(chargeError))
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    void fetchCharges()
  }, [fetchCharges])

  return {
    charges,
    isLoading,
    error,
    refetch: fetchCharges,
  }
}