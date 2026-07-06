import { useState } from 'react'
import { serviceRequestService } from "@/Infrastructure/Services/ServiceRequestService.ts"
import { UpdateStatusUseCase } from "@/Application/UseCases/UpdateStatusUseCase.ts"

const updateStatusUseCase = new UpdateStatusUseCase(serviceRequestService)

const getErrorMessage = (error: unknown): string => {
    if (error instanceof Error && error.message) {
        return error.message
    }
    return 'Unable to update request status.'
}

export function useUpdateStatus() {
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    const updateStatus = async (requestId: number, status: string) => {
        setIsLoading(true)
        setError(null)

        try {
            return await updateStatusUseCase.execute(requestId, status)
        } catch (requestError: unknown) {
            const msg = getErrorMessage(requestError)
            setError(msg)
            throw new Error(msg)
        } finally {
            setIsLoading(false)
        }
    }

    return {
        updateStatus,
        isUpdating: isLoading,
        updateError: error,
    }
}