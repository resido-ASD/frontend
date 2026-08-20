import { useCallback, useEffect, useState } from 'react'
import type { Poll } from '@/Domain/Entities/Poll'
import { GetManagerPollsUseCase } from '@/Application/UseCases/GetManagerPollsUseCase'
import { pollService } from '@/Infrastructure/Services/PollService'

const getManagerPollsUseCase = new GetManagerPollsUseCase(pollService)

const getErrorMessage = (error: unknown): string => {
  if (error instanceof Error && error.message) {
    return error.message
  }
  return 'Unable to load polls.'
}

export function useManagerPolls() {
  const [polls, setPolls] = useState<Poll[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchPolls = useCallback(async () => {
    setIsLoading(true)
    setError(null)
    try {
      const result = await getManagerPollsUseCase.execute()
      setPolls(result)
    } catch (err: unknown) {
      setError(getErrorMessage(err))
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    void fetchPolls()
  }, [fetchPolls])

  return {
    polls,
    isLoading,
    error,
    refetch: fetchPolls,
  }
}
