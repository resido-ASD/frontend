import { describe, expect, it, vi, beforeEach } from 'vitest'
import { renderHook, waitFor } from '@testing-library/react'
import type { AmenitySessionAvailability } from '@/Domain/Entities/Amenity'

const { listAvailabilityMock } = vi.hoisted(() => ({
  listAvailabilityMock: vi.fn(),
}))

vi.mock('@/Infrastructure/Services/ReservationService', () => ({
  reservationService: {
    listAvailability: listAvailabilityMock,
  },
}))

const { useAmenityAvailability } = await import('./useAmenityAvailability')

const mockSession: AmenitySessionAvailability = {
  id: 1,
  amenity_id: 5,
  amenity_name: 'Swimming pool',
  description: 'Indoor pool session',
  building_id: 2,
  building_name: 'Building A',
  capacity: 10,
  status: 'active',
  confirmed_reservations: 3,
  remaining_capacity: 7,
  start_time: '2026-08-11T09:00:00Z',
  end_time: '2026-08-11T10:00:00Z',
}

describe('useAmenityAvailability', () => {
  beforeEach(() => {
    listAvailabilityMock.mockReset()
  })

  it('loads amenity availability successfully', async () => {
    listAvailabilityMock.mockResolvedValueOnce([mockSession])

    const { result } = renderHook(() => useAmenityAvailability())
    expect(result.current.isLoading).toBe(true)

    await waitFor(() => expect(result.current.isLoading).toBe(false))

    expect(result.current.sessions).toEqual([mockSession])
    expect(result.current.error).toBeNull()
  })

  it('sets an error message when loading fails', async () => {
    listAvailabilityMock.mockRejectedValueOnce(new Error('Network down'))

    const { result } = renderHook(() => useAmenityAvailability())

    await waitFor(() => expect(result.current.isLoading).toBe(false))

    expect(result.current.sessions).toEqual([])
    expect(result.current.error).toBe('Network down')
  })

  it('refetches availability when refetch is called', async () => {
    listAvailabilityMock.mockResolvedValueOnce([mockSession])

    const { result } = renderHook(() => useAmenityAvailability())
    await waitFor(() => expect(result.current.isLoading).toBe(false))

    listAvailabilityMock.mockResolvedValueOnce([])
    await result.current.refetch()

    await waitFor(() => expect(result.current.sessions).toEqual([]))
    expect(listAvailabilityMock).toHaveBeenCalledTimes(2)
  })
})