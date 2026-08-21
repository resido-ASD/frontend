import {beforeEach, describe, expect, it, vi} from 'vitest'
import {renderHook, waitFor} from '@testing-library/react'
import type {ResidentAnnouncement} from '@/Domain/Entities/Announcement'

const {listFeedMock} = vi.hoisted(() => ({
    listFeedMock: vi.fn(),
}))

vi.mock('@/Infrastructure/Services/AnnouncementService', () => ({
    announcementService: {
        listFeed: listFeedMock,
    },
}))

const {useResidentAnnouncements} =
    await import('./useResidentAnnouncements')

const mockAnnouncement: ResidentAnnouncement = {
    id: 1,
    building_id: 10,
    building_name: 'Building A',
    author_username: 'manager_user',
    title: 'Elevator Maintenance',
    content: 'Elevator will be unavailable.',
    published_at: '2026-08-20T10:00:00Z',
    updated_at: '2026-08-20T10:00:00Z',
}

describe('useResidentAnnouncements', () => {
    beforeEach(() => {
        listFeedMock.mockReset()
    })

    it('loads resident announcements successfully', async () => {
        listFeedMock.mockResolvedValueOnce([
            mockAnnouncement,
        ])

        const {result} = renderHook(() =>
            useResidentAnnouncements()
        )

        expect(result.current.isLoading).toBe(true)

        await waitFor(() =>
            expect(result.current.isLoading).toBe(false)
        )

        expect(result.current.announcements).toEqual([
            mockAnnouncement,
        ])

        expect(result.current.error).toBeNull()
        expect(listFeedMock).toHaveBeenCalledTimes(1)
    })

    it('sets an error message when feed loading fails', async () => {
        listFeedMock.mockRejectedValueOnce(
            new Error('Access denied')
        )

        const {result} = renderHook(() =>
            useResidentAnnouncements()
        )

        await waitFor(() =>
            expect(result.current.isLoading).toBe(false)
        )

        expect(result.current.announcements).toEqual([])
        expect(result.current.error).toBe('Access denied')
    })

    it('refetches resident announcements', async () => {
        listFeedMock.mockResolvedValueOnce([
            mockAnnouncement,
        ])

        const {result} = renderHook(() =>
            useResidentAnnouncements()
        )

        await waitFor(() =>
            expect(result.current.isLoading).toBe(false)
        )

        listFeedMock.mockResolvedValueOnce([])

        await result.current.refetch()

        await waitFor(() =>
            expect(result.current.announcements).toEqual([])
        )

        expect(listFeedMock).toHaveBeenCalledTimes(2)
    })
})