import { useCallback, useEffect, useState } from 'react'

import type { ManagerAnnouncement } from '@/Domain/Entities/Announcement'
import { GetAnnouncementsUseCase } from '@/Application/UseCases/GetAnnouncementsUseCase'
import { announcementService } from '@/Infrastructure/Services/AnnouncementService'

const getAnnouncementsUseCase = new GetAnnouncementsUseCase(
    announcementService
)

const getErrorMessage = (error: unknown): string => {
  if (error instanceof Error && error.message) {
    return error.message
  }

  return 'Unable to load announcements.'
}

export function useAnnouncements() {
  const [announcements, setAnnouncements] = useState<
      ManagerAnnouncement[]
  >([])

  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchAnnouncements = useCallback(async () => {
    setIsLoading(true)
    setError(null)

    try {
      const result = await getAnnouncementsUseCase.execute()
      setAnnouncements(result)
    } catch (announcementError: unknown) {
      setError(getErrorMessage(announcementError))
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