import {useState} from 'react'
import {announcementService} from '@/Infrastructure/Services/AnnouncementService'
import type {CreateAnnouncementDTO, Announcement} from '@/Domain/Entities/Announcement'

export const useCreateAnnouncement = () => {
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [error, setError] = useState<string | null>(null)

    const submitAnnouncement = async (
        data: Omit<CreateAnnouncementDTO, 'created_at'>
    ): Promise<Announcement> => {
        setIsSubmitting(true)
        setError(null)

        try {
            const payload: CreateAnnouncementDTO = {
                title: data.title.trim(),
                description: data.description?.trim(),
                created_at: new Date().toISOString(),
            }

            const created = await announcementService.createAnnouncement(payload)
            return created
        } catch (err: any) {
            const errMsg = err?.message || 'Failed to create announcement.'
            setError(errMsg)
            throw new Error(errMsg)
        } finally {
            setIsSubmitting(false)
        }
    }

    return {
        submitAnnouncement,
        isSubmitting,
        error,
    }
}