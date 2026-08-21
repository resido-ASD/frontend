import {useState} from 'react'
import type {ManagerAnnouncement} from '@/Domain/Entities/Announcement'
import {CreateAnnouncementUseCase} from '@/Application/UseCases/CreateAnnouncementUseCase'
import {announcementService} from '@/Infrastructure/Services/AnnouncementService'
import {authService} from '@/Infrastructure/Services/AuthService'
import {getApiErrorMessage} from '@/utils/errorMessage'

const createAnnouncementUseCase =
    new CreateAnnouncementUseCase(announcementService)

interface CreateAnnouncementFormData {
    title: string
    content: string
}

export const useCreateAnnouncement = () => {
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [error, setError] = useState<string | null>(null)

    const submitAnnouncement = async (
        data: CreateAnnouncementFormData
    ): Promise<ManagerAnnouncement> => {
        setIsSubmitting(true)
        setError(null)

        try {
            const buildingId =
                authService.getManagedBuildingId()

            if (buildingId === null) {
                throw new Error(
                    'No managed building was found for the current manager.'
                )
            }

            return await createAnnouncementUseCase.execute({
                building_id: buildingId,
                title: data.title.trim(),
                content: data.content.trim(),
            })
        } catch (err: unknown) {
            const errorMessage = getApiErrorMessage(
                err,
                'Failed to publish announcement.'
            )

            setError(errorMessage)

            throw err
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