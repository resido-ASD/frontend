import { useState } from 'react'
import type { VoteDTO } from '@/Domain/Entities/Poll'
import { CastVoteUseCase } from '@/Application/UseCases/CastVoteUseCase'
import { pollService } from '@/Infrastructure/Services/PollService'
import { getApiErrorMessage } from '@/utils/errorMessage'

const castVoteUseCase = new CastVoteUseCase(pollService)

export function useVotePoll() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const vote = async (pollId: number, data: VoteDTO) => {
    setIsSubmitting(true)
    setError(null)
    try {
      await castVoteUseCase.execute(pollId, data)
      return true
    } catch (err: unknown) {
      setError(getApiErrorMessage(err, 'Unable to cast vote.'))
      return false
    } finally {
      setIsSubmitting(false)
    }
  }

  const clearError = () => setError(null)

  return {
    vote,
    isSubmitting,
    error,
    clearError,
  }
}
