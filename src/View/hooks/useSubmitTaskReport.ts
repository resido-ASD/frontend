import { useState } from 'react'

export interface TaskReportPayload {
    finalCost: number
    description?: string
}

export const useSubmitTaskReport = () => {
    const [isSubmitting, setIsSubmitting] = useState(false)

    const submitReport = async (requestId: number, payload: TaskReportPayload) => {
        setIsSubmitting(true)
        try {
            // TODO: add API request later

            // Temporary mock logic or API request call
            console.log(`Submitting report for request #${requestId}:`, payload)
        } finally {
            setIsSubmitting(false)
        }
    }

    return {
        submitReport,
        isSubmitting,
    }
}