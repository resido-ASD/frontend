import { useState } from 'react'
import type { Reservation } from '@/Domain/Entities/Reservation'
import { CreateReservationUseCase } from '@/Application/UseCases/CreateReservationUseCase'
import { reservationService } from '@/Infrastructure/Services/ReservationService'
import { getApiErrorMessage } from '@/utils/errorMessage'

const createReservationUseCase = new CreateReservationUseCase(
  reservationService
)

export function useCreateReservation() {
  const [bookingSessionId, setBookingSessionId] = useState<number | null>(
    null
  )
  const [error, setError] = useState<string | null>(null)
  const [successMessage, setSuccessMessage] = useState<string | null>(null)

  const book = async (sessionId: number): Promise<Reservation | null> => {
    setBookingSessionId(sessionId)
    setError(null)
    setSuccessMessage(null)

    try {
      const reservation = await createReservationUseCase.execute(sessionId)
      setSuccessMessage('Your reservation was booked successfully.')
      return reservation
    } catch (bookError: unknown) {
      setError(
        getApiErrorMessage(
          bookError,
          'This session is no longer available. Please choose another one.'
        )
      )
      return null
    } finally {
      setBookingSessionId(null)
    }
  }

  return {
    book,
    bookingSessionId,
    error,
    successMessage,
  }
}