import {beforeEach, describe, expect, it, vi} from 'vitest'
import {act, renderHook} from '@testing-library/react'

const {deleteAnnouncementMock} = vi.hoisted(() => ({
    deleteAnnouncementMock: vi.fn(),
}))

vi.mock('@/Infrastructure/Services/AnnouncementService', () => ({
    announcementService: {
        deleteAnnouncement: deleteAnnouncementMock,
    },
}))

const {useDeleteAnnouncement} =
    await import('./useDeleteAnnouncement')

describe('useDeleteAnnouncement', () => {
    beforeEach(() => {
        deleteAnnouncementMock.mockReset()
    })

    it('deletes an announcement successfully', async () => {
        deleteAnnouncementMock.mockResolvedValueOnce(undefined)

        const {result} = renderHook(() =>
            useDeleteAnnouncement()
        )

        await act(async () => {
            await result.current.deleteAnnouncement(1)
        })

        expect(
            deleteAnnouncementMock
        ).toHaveBeenCalledWith(1)

        expect(result.current.error).toBeNull()
        expect(result.current.isDeleting).toBe(false)
    })

    it('sets an error when delete fails', async () => {
        deleteAnnouncementMock.mockRejectedValueOnce(
            new Error('Delete failed')
        )

        const {result} = renderHook(() =>
            useDeleteAnnouncement()
        )

        await act(async () => {
            try {
                await result.current.deleteAnnouncement(1)
            } catch {
                // Expected rejection
            }
        })

        expect(result.current.error).toBe(
            'Delete failed'
        )

        expect(result.current.isDeleting).toBe(false)
    })
})