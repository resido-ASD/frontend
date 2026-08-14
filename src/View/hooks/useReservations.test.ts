import { describe, expect, it, vi, beforeEach } from 'vitest'
import { renderHook, waitFor, act } from '@testing-library/react'
import type { Reservation } from '@/Domain/Entities/Reservation'

const { listMyReservationsMock, cancelMock } = vi.hoisted(() => ({
  listMyReservationsMock: vi.fn(),
  cancelMock: vi.fn(),
}))

vi.mock('@/Infrastructure/Services/ReservationService', () => ({
  reservationService: {
    listMyReservations: listMyReservationsMock,
    cancel: cancelMock,
  },
}))

const { useReservations } = await import('./useReservations')

const mockReservation: Reservation = {
  id: 1,
  session_id: 10,
  amenity_id: 5,
  amenity_name: 'Swimming pool',
  building_id: 2,
  building_name: 'Building A',
  start_time: '2026-08-11T09:00:00Z',
  end_time: '2026-08-11T10:00:00Z',
  status: 'confirmed',
  created_at: '2026-08-10T12:00:00Z',
  updated_at: '2026-08-10T12:00:00Z',
}

describe('useReservations', () => {
  beforeEach(() => {
    listMyReservationsMock.mockReset()
    cancelMock.mockReset()
  })

  it('loads the resident reservations successfully', async () => {
    listMyReservationsMock.mockResolvedValueOnce([mockReservation])

    const { result } = renderHook(() => useReservations())
    expect(result.current.isLoading).toBe(true)

    await waitFor(() => expect(result.current.isLoading).toBe(false))

    expect(result.current.reservations).toEqual([mockReservation])
    expect(result.current.error).toBeNull()
  })

  it('sets an error message when loading fails', async () => {
    listMyReservationsMock.mockRejectedValueOnce(new Error('Network down'))

    const { result } = renderHook(() => useReservations())

    await waitFor(() => expect(result.current.isLoading).toBe(false))

    expect(result.current.reservations).toEqual([])
    expect(result.current.error).toBe('Network down')
  })

  it('updates the reservation in place after a successful cancel', async () => {
    listMyReservationsMock.mockResolvedValueOnce([mockReservation])

    const { result } = renderHook(() => useReservations())
    await waitFor(() => expect(result.current.isLoading).toBe(false))

    const cancelledReservation: Reservation = {
      ...mockReservation,
      status: 'cancelled',
    }
    cancelMock.mockResolvedValueOnce(cancelledReservation)

    await act(async () => {
      await result.current.cancelReservation(mockReservation.id)
    })

    expect(result.current.reservations[0].status).toBe('cancelled')
    expect(result.current.cancelError).toBeNull()
  })

  it('sets a cancel error when the API rejects with a detail message', async () => {
    listMyReservationsMock.mockResolvedValueOnce([mockReservation])

    const { result } = renderHook(() => useReservations())
    await waitFor(() => expect(result.current.isLoading).toBe(false))

    cancelMock.mockRejectedValueOnce({
      response: { data: { detail: 'An attended reservation cannot be cancelled.' } },
    })

    await act(async () => {
      await result.current.cancelReservation(mockReservation.id)
    })

    expect(result.current.cancelError).toBe(
      'An attended reservation cannot be cancelled.'
    )
  })
})