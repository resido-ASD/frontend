import {beforeEach, describe, expect, it, vi} from 'vitest'
import {renderHook, waitFor} from '@testing-library/react'

import type {ManagerAnnouncement} from '@/Domain/Entities/Announcement'
import {AnnouncementStatus} from '@/Domain/Enums/AnnouncementEnums'

const {getManagedMock} = vi.hoisted(() => ({
    getManagedMock: vi.fn(),
}))

vi.mock('@/Infrastructure/Services/AnnouncementService', () => ({
    announcementService: {
        getManaged: getManagedMock,
    },
}))

const {useAnnouncement} = await import('./useAnnouncement')

const mockAnnouncement: ManagerAnnouncement = {
    id: 1,
    building_id: 10,
    building_name: 'Building A',
    author_id: 5,
    author_username: 'manager_user',
    title: 'Water Maintenance',
    content: 'Water will be unavailable.',
    status: AnnouncementStatus.PUBLISHED,
    published_at: '2026-08-20T10:00:00Z',
    created_at: '2026-08-20T10:00:00Z',
    updated_at: '2026-08-20T10:00:00Z',
}

describe('useAnnouncement', () => {
    beforeEach(() => {
        getManagedMock.mockReset()
    })

    it('loads a managed announcement successfully', async () => {
        getManagedMock.mockResolvedValueOnce(mockAnnouncement)

        const {result} = renderHook(() =>
            useAnnouncement(1)
        )

        await waitFor(() =>
            expect(result.current.isLoading).toBe(false)
        )

        expect(result.current.announcement).toEqual(
            mockAnnouncement
        )

        expect(result.current.error).toBeNull()

        expect(getManagedMock).toHaveBeenCalledWith(1)
    })

    it('does not request an announcement when id is null', async () => {
        const {result} = renderHook(() =>
            useAnnouncement(null)
        )

        await waitFor(() =>
            expect(result.current.announcement).toBeNull()
        )

        expect(getManagedMock).not.toHaveBeenCalled()
        expect(result.current.isLoading).toBe(false)
    })

    it('sets an error message when loading fails', async () => {
        getManagedMock.mockRejectedValueOnce(
            new Error('Announcement not found')
        )

        const {result} = renderHook(() =>
            useAnnouncement(1)
        )

        await waitFor(() =>
            expect(result.current.isLoading).toBe(false)
        )

        expect(result.current.error).toBe(
            'Announcement not found'
        )

        expect(result.current.announcement).toBeNull()
    })
})