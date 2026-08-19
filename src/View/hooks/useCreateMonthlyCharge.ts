import { useCallback, useState } from 'react'
import { chargeService } from '@/Infrastructure/Services/ChargeService'
import type { MonthlyChargeInput } from '@/Domain/Services/Interface/IChargeService'

export function useCreateMonthlyCharge(buildingId: number | null) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const create = useCallback(async (input: MonthlyChargeInput) => {
    if (!buildingId) {
      setError('No building found.')
      return
    }
    setIsSubmitting(true)
    setError(null)
    try {
      await chargeService.createMonthlyCharges(buildingId, input)
    } catch (err: unknown) {
      const apiError = err as { response?: { data?: { detail?: string } } }
      setError(apiError.response?.data?.detail || 'Failed to create charge.')
      throw err
    } finally {
      setIsSubmitting(false)
    }
  }, [buildingId])

  return { create, isSubmitting, error }
}
