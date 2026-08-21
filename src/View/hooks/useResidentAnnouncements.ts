import { useCallback, useEffect, useState } from 'react'

import type { ResidentAnnouncement } from '@/Domain/Entities/Announcement'

import { GetResidentAnnouncementsUseCase } from '@/Application/UseCases/GetResidentAnnouncementsUseCase'

import { announcementService } from '@/Infrastructure/Services/AnnouncementService'

const getResidentAnnouncementsUseCase =
    new GetResidentAnnouncementsUseCase(
        announcementService
    )

export const useResidentAnnouncements = () => {
    const [announcements, setAnnouncements] = useState<
        ResidentAnnouncement[]
    >([])

    const [isLoading, setIsLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    const fetchAnnouncements = useCallback(async () => {
        setIsLoading(true)
        setError(null)

        try {
            const result =
                await getResidentAnnouncementsUseCase.execute()

            setAnnouncements(result)
        } catch (err: unknown) {
            const message =
                err instanceof Error
                    ? err.message
                    : 'Unable to load announcements.'

            setError(message)
        } finally {
            setIsLoading(false)
        }
    }, [])

    useEffect(() => {
        void fetchAnnouncements()
    }, [fetchAnnouncements])

    return {
        announcements,
        isLoading,
        error,
        refetch: fetchAnnouncements,
    }
}