import { useCallback, useEffect, useState } from 'react'
import type { ManagedAmenitySession } from '@/Domain/Entities/Amenity'
import { GetManagedSessionsUseCase } from '@/Application/UseCases/GetManagedSessionsUseCase'
import { reservationService } from '@/Infrastructure/Services/ReservationService'
import { getApiErrorMessage } from '@/utils/errorMessage'

const getManagedSessionsUseCase = new GetManagedSessionsUseCase(
  reservationService
)

export function useManagedSessions() {
  const [sessions, setSessions] = useState<ManagedAmenitySession[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchSessions = useCallback(async () => {
    setIsLoading(true)
    setError(null)

    try {
      const result = await getManagedSessionsUseCase.execute()
      setSessions(result)
    } catch (fetchError: unknown) {
      setError(
        getApiErrorMessage(fetchError, 'Unable to load amenity sessions.')
      )
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    void fetchSessions()
  }, [fetchSessions])

  return {
    sessions,
    isLoading,
    error,
    refetch: fetchSessions,
  }
}
