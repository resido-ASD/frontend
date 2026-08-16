import { useCallback, useEffect, useState } from 'react'
import type {
  ReservationReport,
  ReservationReportDetail,
} from '@/Domain/Entities/ReservationReport'
import { GetManagerReservationReportUseCase } from '@/Application/UseCases/GetManagerReservationReportUseCase'
import { MarkReservationAttendedUseCase } from '@/Application/UseCases/MarkReservationAttendedUseCase'
import { reservationService } from '@/Infrastructure/Services/ReservationService'
import { getApiErrorMessage } from '@/utils/errorMessage'

const getManagerReservationReportUseCase = new GetManagerReservationReportUseCase(
  reservationService
)
const markReservationAttendedUseCase = new MarkReservationAttendedUseCase(
  reservationService
)

export function useManagerReservationReport() {
  const [report, setReport] = useState<ReservationReport | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [markingId, setMarkingId] = useState<number | null>(null)
  const [markError, setMarkError] = useState<string | null>(null)

  const fetchReport = useCallback(async () => {
    setIsLoading(true)
    setError(null)

    try {
      const result = await getManagerReservationReportUseCase.execute()
      setReport(result)
    } catch (fetchError: unknown) {
      setError(
        getApiErrorMessage(fetchError, 'Unable to load the reservation report.')
      )
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    void fetchReport()
  }, [fetchReport])

  const markAttended = useCallback(
    async (detail: ReservationReportDetail) => {
      setMarkingId(detail.id)
      setMarkError(null)

      try {
        await markReservationAttendedUseCase.execute(detail.id)
        await fetchReport()
      } catch (markException: unknown) {
        setMarkError(
          getApiErrorMessage(
            markException,
            'Unable to mark this reservation as attended.'
          )
        )
      } finally {
        setMarkingId(null)
      }
    },
    [fetchReport]
  )

  return {
    report,
    isLoading,
    error,
    refetch: fetchReport,
    markAttended,
    markingId,
    markError,
  }
}
