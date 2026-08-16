import { useCallback, useState } from 'react'
import { workReportService } from '@/Infrastructure/Services/WorkReportService'
import { GetWorkReportUseCase } from '@/Application/UseCases/GetWorkReportUseCase'
import { getApiErrorMessage } from '@/utils/errorMessage'
import type { WorkReport } from '@/Domain/Entities/WorkReport'

const getWorkReportUseCase = new GetWorkReportUseCase(workReportService)

export function useWorkReport() {
  const [report, setReport] = useState<WorkReport | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchReport = useCallback(async (serviceRequestId: number) => {
    setIsLoading(true)
    setError(null)
    try {
      const result = await getWorkReportUseCase.execute(serviceRequestId)
      setReport(result)
      return result
    } catch (requestError: unknown) {
      const message = getApiErrorMessage(
        requestError,
        'Unable to load the worker task report.'
      )
      setError(message)
      setReport(null)
      return null
    } finally {
      setIsLoading(false)
    }
  }, [])

  const reset = useCallback(() => {
    setReport(null)
    setError(null)
    setIsLoading(false)
  }, [])

  return { report, isLoading, error, fetchReport, reset }
}