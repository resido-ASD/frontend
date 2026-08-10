import {describe, expect, it, vi, beforeEach} from 'vitest'
import {render, screen, fireEvent} from '@testing-library/react'
import '@testing-library/jest-dom'
import {RequestStatus} from '@/Domain/Enums/ServiceRequestEnums'

const {assignAndAcceptMock, updateStatusMock} = vi.hoisted(() => ({
    assignAndAcceptMock: vi.fn(),
    updateStatusMock: vi.fn(),
}))

vi.mock('@/View/hooks/useAssignWorker', () => ({
    useAssignWorker: () => ({
        assignAndAccept: assignAndAcceptMock,
        isAssigning: false,
    }),
}))

vi.mock('@/View/hooks/useUpdateStatus', () => ({
    useUpdateStatus: () => ({
        updateStatus: updateStatusMock,
        isUpdating: false,
    }),
}))

const {ManagerRequestsList} = await import('./ManagerRequestsList')

const mockWorkers = [{id: 1, name: 'John Doe'}]

const mockPendingRequest: any = {
    id: 101,
    title: 'Fix Plumbing',
    description: 'Water leak in bath',
    status: RequestStatus.PENDING,
    created_at: '2026-08-01',
    building_id: 12,
    unit_id: 4,
    resident: {firstName: 'Ali', lastName: 'Rezai'},
    assigned_worker: null,
    payment_method: null,
}

describe('ManagerRequestsList - Task Report Features', () => {
    const mockOnRefresh = vi.fn()

    beforeEach(() => {
        assignAndAcceptMock.mockReset()
        updateStatusMock.mockReset()
        mockOnRefresh.mockReset()
    })

    it('disables View Report button when task status is not COMPLETED', () => {
        render(
            <ManagerRequestsList
                requests={[mockPendingRequest]}
                workers={mockWorkers}
                onRefresh={mockOnRefresh}
            />
        )

        const viewReportBtn = screen.getByRole('button', {name: /View Report/i})
        expect(viewReportBtn).toBeDisabled()
    })

    it('enables View Report button when task is COMPLETED and opens ViewTaskReportModal on click', () => {
        const completedRequest = {...mockPendingRequest, status: RequestStatus.COMPLETED}

        render(
            <ManagerRequestsList
                requests={[completedRequest]}
                workers={mockWorkers}
                onRefresh={mockOnRefresh}
            />
        )

        const viewReportBtn = screen.getByRole('button', {name: /View Report/i})
        expect(viewReportBtn).not.toBeDisabled()

        fireEvent.click(viewReportBtn)

        expect(screen.getByText('Worker Task Report')).toBeInTheDocument()
    })
})