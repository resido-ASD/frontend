import { useState } from 'react'
import { workReportService } from '@/Infrastructure/Services/WorkReportService'
import { SubmitWorkReportUseCase } from '@/Application/UseCases/SubmitWorkReportUseCase'
import { getApiErrorMessage } from '@/utils/errorMessage'

export interface TaskReportPayload {
    finalCost: number
    description?: string
}

const submitWorkReportUseCase = new SubmitWorkReportUseCase(workReportService)

export const useSubmitTaskReport = () => {
    const [isSubmitting, setIsSubmitting] = useState(false)

    const submitReport = async (requestId: number, payload: TaskReportPayload) => {
        setIsSubmitting(true)
        try {
            return await submitWorkReportUseCase.execute(
                requestId,
                payload.finalCost,
                payload.description || ''
            )
        } catch (requestError: unknown) {
            throw new Error(
                getApiErrorMessage(requestError, 'Failed to submit the task report.')
            )
        } finally {
            setIsSubmitting(false)
        }
    }

    return {
        submitReport,
        isSubmitting,
    }
}