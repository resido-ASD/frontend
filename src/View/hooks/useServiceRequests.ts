import { useCallback, useEffect, useState } from 'react'
import type { ServiceRequest } from '@/Domain/Entities/ServiceRequest'
import { GetServiceRequestsUseCase } from '@/Application/UseCases/GetServiceRequestsUseCase'
import { serviceRequestService } from '@/Infrastructure/Services/ServiceRequestService'

const getServiceRequestsUseCase = new GetServiceRequestsUseCase(
  serviceRequestService
)

const getErrorMessage = (error: unknown): string => {
  if (error instanceof Error && error.message) {
    return error.message
  }

  return 'Unable to load service requests.'
}

export function useServiceRequests() {
  const [requests, setRequests] = useState<ServiceRequest[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchRequests = useCallback(async () => {
    setIsLoading(true)
    setError(null)

    try {
      const result = await getServiceRequestsUseCase.execute()
      setRequests(result)
    } catch (requestError: unknown) {
      setError(getErrorMessage(requestError))
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    void fetchRequests()
  }, [fetchRequests])

  return {
    requests,
    isLoading,
    error,
    refetch: fetchRequests,
  }
}