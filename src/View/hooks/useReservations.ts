import { useCallback, useEffect, useState } from 'react'
import type { Reservation } from '@/Domain/Entities/Reservation'
import { GetMyReservationsUseCase } from '@/Application/UseCases/GetMyReservationsUseCase'
import { CancelReservationUseCase } from '@/Application/UseCases/CancelReservationUseCase'
import { reservationService } from '@/Infrastructure/Services/ReservationService'
import { getApiErrorMessage } from '@/utils/errorMessage'

const getMyReservationsUseCase = new GetMyReservationsUseCase(
  reservationService
)
const cancelReservationUseCase = new CancelReservationUseCase(
  reservationService
)

export function useReservations() {
  const [reservations, setReservations] = useState<Reservation[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [cancellingId, setCancellingId] = useState<number | null>(null)
  const [cancelError, setCancelError] = useState<string | null>(null)

  const fetchReservations = useCallback(async () => {
    setIsLoading(true)
    setError(null)

    try {
      const result = await getMyReservationsUseCase.execute()
      setReservations(result)
    } catch (fetchError: unknown) {
      setError(
        getApiErrorMessage(fetchError, 'Unable to load your reservations.')
      )
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    void fetchReservations()
  }, [fetchReservations])

  const cancelReservation = useCallback(async (reservationId: number) => {
    setCancellingId(reservationId)
    setCancelError(null)

    try {
      const updated = await cancelReservationUseCase.execute(reservationId)
      setReservations((previous) =>
        previous.map((reservation) =>
          reservation.id === updated.id ? updated : reservation
        )
      )
    } catch (cancelException: unknown) {
      setCancelError(
        getApiErrorMessage(
          cancelException,
          'Unable to cancel this reservation.'
        )
      )
    } finally {
      setCancellingId(null)
    }
  }, [])

  return {
    reservations,
    isLoading,
    error,
    refetch: fetchReservations,
    cancelReservation,
    cancellingId,
    cancelError,
  }
}