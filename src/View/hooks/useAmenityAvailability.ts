import { useCallback, useEffect, useState } from 'react'
import type { AmenitySessionAvailability } from '@/Domain/Entities/Amenity'
import { GetAmenityAvailabilityUseCase } from '@/Application/UseCases/GetAmenityAvailabilityUseCase'
import { reservationService } from '@/Infrastructure/Services/ReservationService'
import { getApiErrorMessage } from '@/utils/errorMessage'

const getAmenityAvailabilityUseCase = new GetAmenityAvailabilityUseCase(
  reservationService
)

export function useAmenityAvailability() {
  const [sessions, setSessions] = useState<AmenitySessionAvailability[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchAvailability = useCallback(async () => {
    setIsLoading(true)
    setError(null)

    try {
      const result = await getAmenityAvailabilityUseCase.execute()
      setSessions(result)
    } catch (availabilityError: unknown) {
      setError(
        getApiErrorMessage(
          availabilityError,
          'Unable to load amenity availability.'
        )
      )
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    void fetchAvailability()
  }, [fetchAvailability])

  return {
    sessions,
    isLoading,
    error,
    refetch: fetchAvailability,
  }
}