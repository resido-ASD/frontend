import { describe, expect, it, vi, beforeEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import '@testing-library/jest-dom'

const { createMock } = vi.hoisted(() => ({
    createMock: vi.fn(),
}))

vi.mock('@/Infrastructure/Services/ServiceRequestService', () => ({
    serviceRequestService: {
        create: createMock,
    },
}))

const { useServiceRequestForm } = await import('./useServiceRequestForm')

describe('useServiceRequestForm', () => {
    beforeEach(() => {
        createMock.mockReset()
    })

    it('initializes with default empty values', () => {
        const { result } = renderHook(() => useServiceRequestForm())

        expect(result.current.form).toEqual({
            title: '',
            description: '',
            buildingId: '',
            unitId: '',
        })
        expect(result.current.errors).toEqual({})
        expect(result.current.isSubmitting).toBe(false)
        expect(result.current.successMessage).toBeNull()
    })

    it('updates field value and clears field error when setField is called', () => {
        const { result } = renderHook(() => useServiceRequestForm())

        act(() => {
            result.current.setField('title', 'Leaky Pipe')
        })

        expect(result.current.form.title).toBe('Leaky Pipe')
    })

    it('validates required and numeric fields before submission', async () => {
        const { result } = renderHook(() => useServiceRequestForm())

        await act(async () => {
            await result.current.submit()
        })

        expect(result.current.errors).toEqual({
            title: 'Title is required.',
            description: 'Description is required.',
            building_id: 'Building ID is required.',
        })
        expect(createMock).not.toHaveBeenCalled()
    })

    it('validates non-numeric buildingId and unitId', async () => {
        const { result } = renderHook(() => useServiceRequestForm())

        act(() => {
            result.current.setField('title', 'Repair')
            result.current.setField('description', 'Repair description')
            result.current.setField('buildingId', 'abc')
            result.current.setField('unitId', 'xyz')
        })

        await act(async () => {
            await result.current.submit()
        })

        expect(result.current.errors).toEqual({
            building_id: 'Building ID must be a positive number.',
            unit_id: 'Unit ID must be a positive number.',
        })
        expect(createMock).not.toHaveBeenCalled()
    })

    it('submits successfully and resets form', async () => {
        createMock.mockResolvedValueOnce({ id: 1 })
        const { result } = renderHook(() => useServiceRequestForm())

        act(() => {
            result.current.setField('title', 'Elevator Repair')
            result.current.setField('description', 'Elevator stuck on 3rd floor')
            result.current.setField('buildingId', '5')
            result.current.setField('unitId', '102')
        })

        await act(async () => {
            await result.current.submit()
        })

        expect(createMock).toHaveBeenCalledWith({
            title: 'Elevator Repair',
            description: 'Elevator stuck on 3rd floor',
            buildingId: 5,
            unitId: 102,
        })

        expect(result.current.form).toEqual({
            title: '',
            description: '',
            buildingId: '',
            unitId: '',
        })
        expect(result.current.successMessage).toBe('Your request was submitted successfully.')
        expect(result.current.isSubmitting).toBe(false)
    })

    it('handles backend API validation errors on submit failure', async () => {
        const apiError = {
            response: {
                data: {
                    title: ['Title is too short.'],
                    detail: 'Validation failed.',
                },
            },
        }
        createMock.mockRejectedValueOnce(apiError)

        const { result } = renderHook(() => useServiceRequestForm())

        act(() => {
            result.current.setField('title', 'Fix')
            result.current.setField('description', 'Fixing things')
            result.current.setField('buildingId', '2')
        })

        await act(async () => {
            await result.current.submit()
        })

        expect(result.current.errors).toEqual({
            title: 'Title is too short.',
            description: undefined,
            building_id: undefined,
            unit_id: undefined,
            non_field: 'Validation failed.',
        })
        expect(result.current.isSubmitting).toBe(false)
    })

    it('handles generic server error on submit failure', async () => {
        createMock.mockRejectedValueOnce(new Error('Network Error'))

        const { result } = renderHook(() => useServiceRequestForm())

        act(() => {
            result.current.setField('title', 'Fix Door')
            result.current.setField('description', 'Broken door lock')
            result.current.setField('buildingId', '1')
        })

        await act(async () => {
            await result.current.submit()
        })

        expect(result.current.errors).toEqual({
            non_field: 'Something went wrong. Please try again.',
        })
        expect(result.current.isSubmitting).toBe(false)
    })
})