import { useState } from 'react'

import type {
    ManagerAnnouncement,
    UpdateAnnouncementInput,
} from '@/Domain/Entities/Announcement'

import { UpdateAnnouncementUseCase } from '@/Application/UseCases/UpdateAnnouncementUseCase'

import { announcementService } from '@/Infrastructure/Services/AnnouncementService'
import { getApiErrorMessage } from '@/utils/errorMessage'

const updateAnnouncementUseCase =
    new UpdateAnnouncementUseCase(
        announcementService
    )

export const useUpdateAnnouncement = () => {
    const [isUpdating, setIsUpdating] = useState(false)
    const [error, setError] = useState<string | null>(null)

    const updateAnnouncement = async (
        announcementId: number,
        data: UpdateAnnouncementInput
    ): Promise<ManagerAnnouncement> => {
        setIsUpdating(true)
        setError(null)

        try {
            return await updateAnnouncementUseCase.execute(
                announcementId,
                data
            )
        } catch (err: unknown) {
            setError(getApiErrorMessage(err, 'Failed to update announcement.'))
            throw err
        } finally {
            setIsUpdating(false)
        }
    }

    return {
        updateAnnouncement,
        isUpdating,
        error,
    }
}