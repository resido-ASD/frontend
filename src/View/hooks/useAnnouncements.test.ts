import {beforeEach, describe, expect, it, vi} from 'vitest'
import {renderHook, waitFor} from '@testing-library/react'

import type {ManagerAnnouncement} from '@/Domain/Entities/Announcement'
import {AnnouncementStatus} from '@/Domain/Enums/AnnouncementEnums'

const {listManagedMock} = vi.hoisted(() => ({
    listManagedMock: vi.fn(),
}))

vi.mock('@/Infrastructure/Services/AnnouncementService', () => ({
    announcementService: {
        listManaged: listManagedMock,
    },
}))

const {useAnnouncements} = await import('./useAnnouncements')

const mockAnnouncement: ManagerAnnouncement = {
    id: 1,
    building_id: 10,
    building_name: 'Building A',
    author_id: 5,
    author_username: 'manager_user',
    title: 'Elevator Maintenance',
    content: 'Elevator will be unavailable.',
    status: AnnouncementStatus.PUBLISHED,
    published_at: '2026-08-20T10:00:00Z',
    created_at: '2026-08-20T10:00:00Z',
    updated_at: '2026-08-20T10:00:00Z',
}

describe('useAnnouncements', () => {
    beforeEach(() => {
        listManagedMock.mockReset()
    })

    it('loads managed announcements successfully', async () => {
        listManagedMock.mockResolvedValueOnce([mockAnnouncement])

        const {result} = renderHook(() => useAnnouncements())

        expect(result.current.isLoading).toBe(true)

        await waitFor(() =>
            expect(result.current.isLoading).toBe(false)
        )

        expect(result.current.announcements).toEqual([
            mockAnnouncement,
        ])

        expect(result.current.error).toBeNull()
        expect(listManagedMock).toHaveBeenCalledTimes(1)
    })

    it('sets an error message when loading fails', async () => {
        listManagedMock.mockRejectedValueOnce(
            new Error('Network down')
        )

        const {result} = renderHook(() => useAnnouncements())

        await waitFor(() =>
            expect(result.current.isLoading).toBe(false)
        )

        expect(result.current.announcements).toEqual([])
        expect(result.current.error).toBe('Network down')
    })

    it('refetches managed announcements', async () => {
        listManagedMock.mockResolvedValueOnce([mockAnnouncement])

        const {result} = renderHook(() => useAnnouncements())

        await waitFor(() =>
            expect(result.current.isLoading).toBe(false)
        )

        listManagedMock.mockResolvedValueOnce([])

        await result.current.refetch()

        await waitFor(() =>
            expect(result.current.announcements).toEqual([])
        )

        expect(listManagedMock).toHaveBeenCalledTimes(2)
    })
})