import { useState } from 'react'
import type { Poll } from '@/Domain/Entities/Poll'
import { ClosePollUseCase } from '@/Application/UseCases/ClosePollUseCase'
import { pollService } from '@/Infrastructure/Services/PollService'
import { getApiErrorMessage } from '@/utils/errorMessage'

const closePollUseCase = new ClosePollUseCase(pollService)

export function useClosePoll() {
  const [isClosing, setIsClosing] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const closePoll = async (pollId: number): Promise<Poll | null> => {
    setIsClosing(true)
    setError(null)
    try {
      return await closePollUseCase.execute(pollId)
    } catch (err: unknown) {
      setError(getApiErrorMessage(err, 'Failed to close poll.'))
      return null
    } finally {
      setIsClosing(false)
    }
  }

  return {
    closePoll,
    isClosing,
    error,
  }
}
