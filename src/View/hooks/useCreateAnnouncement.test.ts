import {beforeEach, describe, expect, it, vi} from 'vitest'
import {act, renderHook} from '@testing-library/react'

import type {ManagerAnnouncement} from '@/Domain/Entities/Announcement'
import {AnnouncementStatus} from '@/Domain/Enums/AnnouncementEnums'

const {
    createAnnouncementMock,
    getManagedBuildingIdMock,
} = vi.hoisted(() => ({
    createAnnouncementMock: vi.fn(),
    getManagedBuildingIdMock: vi.fn(),
}))

vi.mock('@/Infrastructure/Services/AnnouncementService', () => ({
    announcementService: {
        createAnnouncement: createAnnouncementMock,
    },
}))

vi.mock('@/Infrastructure/Services/AuthService', () => ({
    authService: {
        getManagedBuildingId: getManagedBuildingIdMock,
    },
}))

const {useCreateAnnouncement} =
    await import('./useCreateAnnouncement')

const mockAnnouncement: ManagerAnnouncement = {
    id: 1,
    building_id: 10,
    building_name: 'Building A',
    author_id: 5,
    author_username: 'manager_user',
    title: 'Gym Cleaning',
    content: 'Closed on Sunday.',
    status: AnnouncementStatus.PUBLISHED,
    published_at: '2026-08-20T10:00:00Z',
    created_at: '2026-08-20T10:00:00Z',
    updated_at: '2026-08-20T10:00:00Z',
}

describe('useCreateAnnouncement', () => {
    beforeEach(() => {
        createAnnouncementMock.mockReset()
        getManagedBuildingIdMock.mockReset()
    })

    it('creates an announcement using the manager building id', async () => {
        getManagedBuildingIdMock.mockReturnValueOnce(10)

        createAnnouncementMock.mockResolvedValueOnce(
            mockAnnouncement
        )

        const {result} = renderHook(() =>
            useCreateAnnouncement()
        )

        let response: ManagerAnnouncement | undefined

        await act(async () => {
            response =
                await result.current.submitAnnouncement({
                    title: '  Gym Cleaning  ',
                    content: '  Closed on Sunday.  ',
                })
        })

        expect(
            getManagedBuildingIdMock
        ).toHaveBeenCalledTimes(1)

        expect(
            createAnnouncementMock
        ).toHaveBeenCalledWith({
            building_id: 10,
            title: 'Gym Cleaning',
            content: 'Closed on Sunday.',
        })

        expect(response).toEqual(mockAnnouncement)
        expect(result.current.error).toBeNull()
        expect(result.current.isSubmitting).toBe(false)
    })

    it('does not create an announcement when no managed building exists', async () => {
        getManagedBuildingIdMock.mockReturnValueOnce(null)

        const {result} = renderHook(() =>
            useCreateAnnouncement()
        )

        await act(async () => {
            await expect(
                result.current.submitAnnouncement({
                    title: 'Announcement',
                    content: 'Details',
                })
            ).rejects.toThrow(
                'No managed building was found for the current manager.'
            )
        })

        expect(
            createAnnouncementMock
        ).not.toHaveBeenCalled()

        expect(result.current.error).toBe(
            'No managed building was found for the current manager.'
        )

        expect(result.current.isSubmitting).toBe(false)
    })

    it('sets an error when creating the announcement fails', async () => {
        getManagedBuildingIdMock.mockReturnValueOnce(10)

        createAnnouncementMock.mockRejectedValueOnce(
            new Error('Failed to create announcement')
        )

        const {result} = renderHook(() =>
            useCreateAnnouncement()
        )

        await act(async () => {
            try {
                await result.current.submitAnnouncement({
                    title: 'Announcement',
                    content: 'Details',
                })
            } catch {
                // Expected rejection
            }
        })

        expect(result.current.error).toBe(
            'Failed to create announcement'
        )

        expect(result.current.isSubmitting).toBe(false)
    })
})