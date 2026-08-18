import { describe, expect, it, vi, beforeEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import '@testing-library/jest-dom'
import type { ManagedAmenitySession } from '@/Domain/Entities/Amenity'

const { listManagedSessionsMock } = vi.hoisted(() => ({
    listManagedSessionsMock: vi.fn(),
}))

vi.mock('@/Infrastructure/Services/ReservationService', () => ({
    reservationService: {
        listManagedSessions: listManagedSessionsMock,
    },
}))

const { useManagedSessions } = await import('./useManagedSessions')

const mockSessions: ManagedAmenitySession[] = [
    {
        id: 7,
        amenity_id: 2,
        amenity_name: 'Pool',
        building_id: 1,
        building_name: 'A',
        start_time: '2026-08-11T08:00:00Z',
        end_time: '2026-08-11T09:00:00Z',
        status: 'active',
        created_at: '2026-08-01T10:00:00Z',
        updated_at: '2026-08-01T10:00:00Z',
    },
]

describe('useManagedSessions', () => {
    beforeEach(() => {
        listManagedSessionsMock.mockReset()
    })

    it('loads the sessions on mount', async () => {
        listManagedSessionsMock.mockResolvedValueOnce(mockSessions)

        const { result } = renderHook(() => useManagedSessions())

        expect(result.current.isLoading).toBe(true)

        await act(async () => {
            await Promise.resolve()
        })

        expect(listManagedSessionsMock).toHaveBeenCalled()
        expect(result.current.sessions).toEqual(mockSessions)
        expect(result.current.isLoading).toBe(false)
        expect(result.current.error).toBeNull()
    })

    it('sets an error when the request fails', async () => {
        listManagedSessionsMock.mockRejectedValueOnce({
            response: { data: { detail: 'Server error' } },
        })

        const { result } = renderHook(() => useManagedSessions())

        await act(async () => {
            await Promise.resolve()
        })

        expect(result.current.sessions).toEqual([])
        expect(result.current.isLoading).toBe(false)
        expect(result.current.error).toBe('Server error')
    })

    it('refetches the sessions when refetch is called', async () => {
        listManagedSessionsMock.mockResolvedValueOnce(mockSessions)

        const { result } = renderHook(() => useManagedSessions())

        await act(async () => {
            await Promise.resolve()
        })

        listManagedSessionsMock.mockResolvedValueOnce([])

        await act(async () => {
            await result.current.refetch()
        })

        expect(listManagedSessionsMock).toHaveBeenCalledTimes(2)
        expect(result.current.sessions).toEqual([])
    })
})
