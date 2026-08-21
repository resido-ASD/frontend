import { useCallback, useEffect, useState } from 'react'

import type { ManagerAnnouncement } from '@/Domain/Entities/Announcement'

import { GetAnnouncementUseCase } from '@/Application/UseCases/GetAnnouncementUseCase'

import { announcementService } from '@/Infrastructure/Services/AnnouncementService'

const getAnnouncementUseCase =
    new GetAnnouncementUseCase(announcementService)

export const useAnnouncement = (
    announcementId: number | null
) => {
    const [announcement, setAnnouncement] =
        useState<ManagerAnnouncement | null>(null)

    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    const fetchAnnouncement = useCallback(async () => {
        if (announcementId === null) {
            setAnnouncement(null)
            return
        }

        setIsLoading(true)
        setError(null)

        try {
            const result =
                await getAnnouncementUseCase.execute(
                    announcementId
                )

            setAnnouncement(result)
        } catch (err: unknown) {
            const message =
                err instanceof Error
                    ? err.message
                    : 'Unable to load announcement.'

            setError(message)
        } finally {
            setIsLoading(false)
        }
    }, [announcementId])

    useEffect(() => {
        void fetchAnnouncement()
    }, [fetchAnnouncement])

    return {
        announcement,
        isLoading,
        error,
        refetch: fetchAnnouncement,
    }
}