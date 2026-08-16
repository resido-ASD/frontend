import { describe, expect, it, vi, beforeEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import '@testing-library/jest-dom'
import type { ReservationReport } from '@/Domain/Entities/ReservationReport'
import type { ReservationReportDetail } from '@/Domain/Entities/ReservationReport'

const { getManagerReportMock, markAttendedMock } = vi.hoisted(() => ({
    getManagerReportMock: vi.fn(),
    markAttendedMock: vi.fn(),
}))

vi.mock('@/Infrastructure/Services/ReservationService', () => ({
    reservationService: {
        getManagerReport: getManagerReportMock,
        markAttended: markAttendedMock,
    },
}))

const { useManagerReservationReport } = await import('./useManagerReservationReport')

const mockDetail: ReservationReportDetail = {
    id: 21,
    session_id: 5,
    resident_id: 9,
    resident_username: 'ali',
    resident_full_name: 'Ali Rezaei',
    start_time: '2026-08-10T09:00:00Z',
    end_time: '2026-08-10T10:00:00Z',
    status: 'confirmed',
    created_at: '2026-08-01T10:00:00Z',
}

const mockReport: ReservationReport = {
    generated_at: '2026-08-16T10:00:00Z',
    summary: {
        amenities_count: 1,
        ended_sessions_count: 2,
        total_reservations: 3,
        confirmed_count: 2,
        cancelled_count: 1,
        attended_count: 0,
        utilization_percentage: 50,
        cancellation_percentage: 33.33,
        attendance_percentage: 0,
    },
    buildings: [],
}

describe('useManagerReservationReport', () => {
    beforeEach(() => {
        getManagerReportMock.mockReset()
        markAttendedMock.mockReset()
    })

    it('loads the report on mount', async () => {
        getManagerReportMock.mockResolvedValueOnce(mockReport)

        const { result } = renderHook(() => useManagerReservationReport())

        expect(result.current.isLoading).toBe(true)

        await act(async () => {
            await Promise.resolve()
        })

        expect(getManagerReportMock).toHaveBeenCalled()
        expect(result.current.report).toEqual(mockReport)
        expect(result.current.isLoading).toBe(false)
        expect(result.current.error).toBeNull()
    })

    it('sets an error when the report fails to load', async () => {
        getManagerReportMock.mockRejectedValueOnce({
            response: { data: { detail: 'Forbidden' } },
        })

        const { result } = renderHook(() => useManagerReservationReport())

        await act(async () => {
            await Promise.resolve()
        })

        expect(result.current.report).toBeNull()
        expect(result.current.isLoading).toBe(false)
        expect(result.current.error).toBe('Forbidden')
    })

    it('marks a reservation as attended and refetches the report', async () => {
        getManagerReportMock.mockResolvedValueOnce(mockReport)
        markAttendedMock.mockResolvedValueOnce(undefined)

        const { result } = renderHook(() => useManagerReservationReport())

        await act(async () => {
            await Promise.resolve()
        })

        getManagerReportMock.mockResolvedValueOnce(mockReport)

        await act(async () => {
            await result.current.markAttended(mockDetail)
        })

        expect(markAttendedMock).toHaveBeenCalledWith(mockDetail.id)
        expect(getManagerReportMock).toHaveBeenCalledTimes(2)
        expect(result.current.markingId).toBeNull()
        expect(result.current.markError).toBeNull()
    })

    it('sets a mark error when attendance fails', async () => {
        getManagerReportMock.mockResolvedValueOnce(mockReport)
        markAttendedMock.mockRejectedValueOnce({
            response: { data: { detail: 'Session has not ended' } },
        })

        const { result } = renderHook(() => useManagerReservationReport())

        await act(async () => {
            await Promise.resolve()
        })

        await act(async () => {
            await result.current.markAttended(mockDetail)
        })

        expect(result.current.markingId).toBeNull()
        expect(result.current.markError).toBe('Session has not ended')
    })
})
