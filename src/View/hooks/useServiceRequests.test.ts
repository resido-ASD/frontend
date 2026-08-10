import {describe, expect, it, vi, beforeEach} from 'vitest'
import {renderHook, waitFor} from '@testing-library/react'
import '@testing-library/jest-dom'
import {RequestStatus} from '@/Domain/Enums/ServiceRequestEnums'
import type {ServiceRequest} from '@/Domain/Entities/ServiceRequest'

const {executeMock} = vi.hoisted(() => ({
    executeMock: vi.fn(),
}))

vi.mock('@/Application/UseCases/GetServiceRequestsUseCase', () => ({
    GetServiceRequestsUseCase: vi.fn().mockImplementation(function () {
        return {execute: executeMock}
    }),
}))

const {useServiceRequests} = await import('./useServiceRequests')

const mockServiceRequest: ServiceRequest = {
    id: 1,
    title: 'Elevator Maintenance',
    description: 'Regular checkup required',
    status: RequestStatus.PENDING,
    building_id: 5,
    unit_id: null,
    payment_method: null,
    budget: null,
    assigned_worker: null,
    created_at: '2026-08-01T00:00:00Z',
    updated_at: '2026-08-01T00:00:00Z',
    resident: {
        id: 1,
        firstName: 'Jane',
        lastName: 'Doe',
        email: 'jane@example.com',
        username: 'janedoe',
        role: 'resident',
    },
}

describe('useServiceRequests', () => {
    beforeEach(() => {
        executeMock.mockReset()
    })

    it('loads service requests successfully', async () => {
        executeMock.mockResolvedValueOnce([mockServiceRequest])

        const {result} = renderHook(() => useServiceRequests())
        expect(result.current.isLoading).toBe(true)

        await waitFor(() => expect(result.current.isLoading).toBe(false))

        expect(result.current.requests).toEqual([mockServiceRequest])
        expect(result.current.error).toBeNull()
    })

    it('sets an error message when loading fails', async () => {
        executeMock.mockRejectedValueOnce(new Error('Failed to fetch requests'))

        const {result} = renderHook(() => useServiceRequests())

        await waitFor(() => expect(result.current.isLoading).toBe(false))

        expect(result.current.requests).toEqual([])
        expect(result.current.error).toBe('Failed to fetch requests')
    })

    it('sets default error message when error has no message string', async () => {
        executeMock.mockRejectedValueOnce('Unknown error')

        const {result} = renderHook(() => useServiceRequests())

        await waitFor(() => expect(result.current.isLoading).toBe(false))

        expect(result.current.error).toBe('Unable to load service requests.')
    })

    it('refetches service requests when refetch is called', async () => {
        executeMock.mockResolvedValueOnce([mockServiceRequest])

        const {result} = renderHook(() => useServiceRequests())
        await waitFor(() => expect(result.current.isLoading).toBe(false))

        executeMock.mockResolvedValueOnce([])
        await result.current.refetch()

        await waitFor(() => expect(result.current.requests).toEqual([]))
        expect(executeMock).toHaveBeenCalledTimes(2)
    })
})