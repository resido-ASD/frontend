import {beforeEach, describe, expect, it, vi} from 'vitest'
import {renderHook, waitFor} from '@testing-library/react'
import type {ResidentAnnouncement} from '@/Domain/Entities/Announcement'

const {getFeedItemMock} = vi.hoisted(() => ({
    getFeedItemMock: vi.fn(),
}))

vi.mock('@/Infrastructure/Services/AnnouncementService', () => ({
    announcementService: {
        getFeedItem: getFeedItemMock,
    },
}))

const {useResidentAnnouncement} =
    await import('./useResidentAnnouncement')

const mockAnnouncement: ResidentAnnouncement = {
    id: 1,
    building_id: 10,
    building_name: 'Building A',
    author_username: 'manager_user',
    title: 'Parking Maintenance',
    content: 'Parking will be closed.',
    published_at: '2026-08-20T10:00:00Z',
    updated_at: '2026-08-20T10:00:00Z',
}

describe('useResidentAnnouncement', () => {
    beforeEach(() => {
        getFeedItemMock.mockReset()
    })

    it('loads a resident announcement successfully', async () => {
        getFeedItemMock.mockResolvedValueOnce(
            mockAnnouncement
        )

        const {result} = renderHook(() =>
            useResidentAnnouncement(1)
        )

        await waitFor(() =>
            expect(result.current.isLoading).toBe(false)
        )

        expect(result.current.announcement).toEqual(
            mockAnnouncement
        )

        expect(result.current.error).toBeNull()

        expect(
            getFeedItemMock
        ).toHaveBeenCalledWith(1)
    })

    it('does not request an announcement when id is null', async () => {
        const {result} = renderHook(() =>
            useResidentAnnouncement(null)
        )

        await waitFor(() =>
            expect(result.current.announcement).toBeNull()
        )

        expect(
            getFeedItemMock
        ).not.toHaveBeenCalled()

        expect(result.current.isLoading).toBe(false)
    })

    it('sets an error when loading the announcement fails', async () => {
        getFeedItemMock.mockRejectedValueOnce(
            new Error('Announcement unavailable')
        )

        const {result} = renderHook(() =>
            useResidentAnnouncement(1)
        )

        await waitFor(() =>
            expect(result.current.isLoading).toBe(false)
        )

        expect(result.current.error).toBe(
            'Announcement unavailable'
        )

        expect(result.current.announcement).toBeNull()
    })
})