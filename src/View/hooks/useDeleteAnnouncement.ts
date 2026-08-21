import { useState } from 'react'

import { DeleteAnnouncementUseCase } from '@/Application/UseCases/DeleteAnnouncementUseCase'

import { announcementService } from '@/Infrastructure/Services/AnnouncementService'

const deleteAnnouncementUseCase =
    new DeleteAnnouncementUseCase(
        announcementService
    )

export const useDeleteAnnouncement = () => {
    const [isDeleting, setIsDeleting] = useState(false)
    const [error, setError] = useState<string | null>(null)

    const deleteAnnouncement = async (
        announcementId: number
    ): Promise<void> => {
        setIsDeleting(true)
        setError(null)

        try {
            await deleteAnnouncementUseCase.execute(
                announcementId
            )
        } catch (err: unknown) {
            const message =
                err instanceof Error
                    ? err.message
                    : 'Failed to delete announcement.'

            setError(message)
            throw err
        } finally {
            setIsDeleting(false)
        }
    }

    return {
        deleteAnnouncement,
        isDeleting,
        error,
    }
}