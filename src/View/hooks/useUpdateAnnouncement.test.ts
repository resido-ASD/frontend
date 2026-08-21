import {beforeEach, describe, expect, it, vi} from 'vitest'
import {act, renderHook} from '@testing-library/react'

import type {ManagerAnnouncement} from '@/Domain/Entities/Announcement'
import {AnnouncementStatus} from '@/Domain/Enums/AnnouncementEnums'

const {updateAnnouncementMock} = vi.hoisted(() => ({
    updateAnnouncementMock: vi.fn(),
}))

vi.mock('@/Infrastructure/Services/AnnouncementService', () => ({
    announcementService: {
        updateAnnouncement: updateAnnouncementMock,
    },
}))

const {useUpdateAnnouncement} =
    await import('./useUpdateAnnouncement')

const updatedAnnouncement: ManagerAnnouncement = {
    id: 1,
    building_id: 10,
    building_name: 'Building A',
    author_id: 5,
    author_username: 'manager_user',
    title: 'Updated Title',
    content: 'Updated Content',
    status: AnnouncementStatus.PUBLISHED,
    published_at: '2026-08-20T10:00:00Z',
    created_at: '2026-08-20T10:00:00Z',
    updated_at: '2026-08-21T10:00:00Z',
}

describe('useUpdateAnnouncement', () => {
    beforeEach(() => {
        updateAnnouncementMock.mockReset()
    })

    it('updates an announcement successfully', async () => {
        updateAnnouncementMock.mockResolvedValueOnce(
            updatedAnnouncement
        )

        const {result} = renderHook(() =>
            useUpdateAnnouncement()
        )

        let response: ManagerAnnouncement | undefined

        await act(async () => {
            response =
                await result.current.updateAnnouncement(
                    1,
                    {
                        title: 'Updated Title',
                        content: 'Updated Content',
                    }
                )
        })

        expect(
            updateAnnouncementMock
        ).toHaveBeenCalledWith(1, {
            title: 'Updated Title',
            content: 'Updated Content',
        })

        expect(response).toEqual(updatedAnnouncement)
        expect(result.current.error).toBeNull()
        expect(result.current.isUpdating).toBe(false)
    })

    it('sets an error when update fails', async () => {
        updateAnnouncementMock.mockRejectedValueOnce(
            new Error('Update failed')
        )

        const {result} = renderHook(() =>
            useUpdateAnnouncement()
        )

        await act(async () => {
            try {
                await result.current.updateAnnouncement(
                    1,
                    {
                        title: 'Updated Title',
                    }
                )
            } catch {
                // Expected rejection
            }
        })

        expect(result.current.error).toBe(
            'Update failed'
        )

        expect(result.current.isUpdating).toBe(false)
    })
})