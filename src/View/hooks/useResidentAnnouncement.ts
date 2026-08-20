import { useCallback, useEffect, useState } from 'react'

import type { ResidentAnnouncement } from '@/Domain/Entities/Announcement'

import { GetResidentAnnouncementUseCase } from '@/Application/UseCases/GetResidentAnnouncementUseCase'

import { announcementService } from '@/Infrastructure/Services/AnnouncementService'

const getResidentAnnouncementUseCase =
    new GetResidentAnnouncementUseCase(
        announcementService
    )

export const useResidentAnnouncement = (
    announcementId: number | null
) => {
    const [announcement, setAnnouncement] =
        useState<ResidentAnnouncement | null>(null)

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
                await getResidentAnnouncementUseCase.execute(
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