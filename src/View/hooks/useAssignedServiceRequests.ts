import {
  useCallback,
  useEffect,
  useState,
} from 'react'

import type { ServiceRequest } from '@/Domain/Entities/ServiceRequest'

import { serviceRequestService } from '@/Infrastructure/Services/ServiceRequestService'

interface UseAssignedServiceRequestsResult {
  requests: ServiceRequest[]
  isLoading: boolean
  error: string | null
  refetch: () => Promise<void>
}

const getErrorMessage = (error: unknown): string => {
  if (error instanceof Error && error.message) {
    return error.message
  }

  return 'Unable to load assigned service requests.'
}

export function useAssignedServiceRequests(
  workerId: number | undefined
): UseAssignedServiceRequestsResult {
  const [requests, setRequests] = useState<
    ServiceRequest[]
  >([])

  const [isLoading, setIsLoading] =
    useState<boolean>(true)

  const [error, setError] =
    useState<string | null>(null)

  const fetchRequests =
    useCallback(async (): Promise<void> => {
      if (workerId === undefined) {
        setRequests([])
        setError(
          'Authenticated worker information is unavailable.'
        )
        setIsLoading(false)
        return
      }

      setIsLoading(true)
      setError(null)

      try {
        const result =
          await serviceRequestService.listAssignedToWorker(
            workerId
          )

        setRequests(result)
      } catch (requestError: unknown) {
        setRequests([])
        setError(getErrorMessage(requestError))
      } finally {
        setIsLoading(false)
      }
    }, [workerId])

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