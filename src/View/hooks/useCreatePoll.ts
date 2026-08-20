import { useState } from 'react'
import type { CreatePollDTO } from '@/Domain/Entities/Poll'
import { CreatePollUseCase } from '@/Application/UseCases/CreatePollUseCase'
import { pollService } from '@/Infrastructure/Services/PollService'

const createPollUseCase = new CreatePollUseCase(pollService)

export function useCreatePoll() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const submitPoll = async (data: CreatePollDTO) => {
    setIsSubmitting(true)
    setError(null)
    try {
      const created = await createPollUseCase.execute(data)
      return created
    } catch (err: any) {
      const message = err?.response?.data?.detail || err?.message || 'Failed to create poll.'
      setError(message)
      throw new Error(message)
    } finally {
      setIsSubmitting(false)
    }
  }

  return {
    submitPoll,
    isSubmitting,
    error,
  }
}
