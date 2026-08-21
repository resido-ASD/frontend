import { useState } from 'react'
import type { Poll } from '@/Domain/Entities/Poll'
import { GetManagerPollDetailUseCase } from '@/Application/UseCases/GetManagerPollDetailUseCase'
import { pollService } from '@/Infrastructure/Services/PollService'
import { getApiErrorMessage } from '@/utils/errorMessage'

const getManagerPollDetailUseCase = new GetManagerPollDetailUseCase(pollService)

export function usePollDetail() {
  const [poll, setPoll] = useState<Poll | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchPoll = async (pollId: number) => {
    setIsLoading(true)
    setError(null)
    try {
      const result = await getManagerPollDetailUseCase.execute(pollId)
      setPoll(result)
    } catch (err: unknown) {
      setError(getApiErrorMessage(err, 'Unable to load poll details.'))
    } finally {
      setIsLoading(false)
    }
  }

  const clearPoll = () => setPoll(null)

  return {
    poll,
    isLoading,
    error,
    fetchPoll,
    clearPoll,
  }
}
