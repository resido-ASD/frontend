import { useState } from 'react'
import type { Poll } from '@/Domain/Entities/Poll'
import { GetResidentPollDetailUseCase } from '@/Application/UseCases/GetResidentPollDetailUseCase'
import { pollService } from '@/Infrastructure/Services/PollService'
import { getApiErrorMessage } from '@/utils/errorMessage'

const getResidentPollDetailUseCase = new GetResidentPollDetailUseCase(pollService)

export function useResidentPollDetail() {
  const [poll, setPoll] = useState<Poll | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchPoll = async (pollId: number) => {
    setIsLoading(true)
    setError(null)
    try {
      const result = await getResidentPollDetailUseCase.execute(pollId)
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
