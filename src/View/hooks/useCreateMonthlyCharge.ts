import { useCallback, useState } from 'react'
import { chargeService } from '@/Infrastructure/Services/ChargeService'
import type { MonthlyChargeInput } from '@/Domain/Services/Interface/IChargeService'
import { getApiErrorMessage } from '@/utils/errorMessage'

export function useCreateMonthlyCharge(buildingName: string | null) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const create = useCallback(async (input: MonthlyChargeInput) => {
    if (!buildingName) {
      setError('No building found.')
      return
    }
    setIsSubmitting(true)
    setError(null)
    try {
      await chargeService.createMonthlyCharges(buildingName, input)
    } catch (err: unknown) {
      setError(getApiErrorMessage(err, 'Failed to create charge.'))
      throw err
    } finally {
      setIsSubmitting(false)
    }
  }, [buildingName])

  return { create, isSubmitting, error }
}
