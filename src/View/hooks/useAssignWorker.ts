import {useState} from 'react'
import {serviceRequestService} from "@/Infrastructure/Services/ServiceRequestService.ts"
import {AssignWorkerUseCase} from "@/Application/UseCases/AssignWorkerUseCase.ts"

const assignWorkerUseCase = new AssignWorkerUseCase(serviceRequestService)

const getErrorMessage = (error: unknown): string => {
    if (error instanceof Error && error.message) {
        return error.message
    }
    return 'Unable to assign worker and update status.'
}

export function useAssignWorker() {
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    const assignAndAccept = async (requestId: number, workerId: number)=> {
        setIsLoading(true)
        setError(null)

        try {
            return await assignWorkerUseCase.execute(requestId, workerId)
        } catch (requestError: unknown) {
            const msg = getErrorMessage(requestError)
            setError(msg)
            throw new Error(msg)
        } finally {
            setIsLoading(false)
        }
    }

    return {
        assignAndAccept,
        isAssigning: isLoading,
        assignError: error,
    }
}