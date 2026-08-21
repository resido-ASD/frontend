import { useCallback, useState } from 'react'
import type { PollResults } from '@/Domain/Entities/Poll'
import { GetManagerPollResultsUseCase } from '@/Application/UseCases/GetManagerPollResultsUseCase'
import { pollService } from '@/Infrastructure/Services/PollService'
import { getApiErrorMessage } from '@/utils/errorMessage'

const getManagerPollResultsUseCase = new GetManagerPollResultsUseCase(pollService)

export function usePollResults() {
  const [results, setResults] = useState<PollResults | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchResults = useCallback(async (pollId: number) => {
    setIsLoading(true)
    setError(null)
    try {
      const result = await getManagerPollResultsUseCase.execute(pollId)
      setResults(result)
    } catch (err: unknown) {
      setError(getApiErrorMessage(err, 'Unable to load poll results.'))
    } finally {
      setIsLoading(false)
    }
  }, [])

  const clearResults = useCallback(() => setResults(null), [])

  return {
    results,
    isLoading,
    error,
    fetchResults,
    clearResults,
  }
}
