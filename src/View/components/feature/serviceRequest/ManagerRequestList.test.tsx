import {describe, expect, it, vi, beforeEach} from 'vitest'
import {render, screen, fireEvent} from '@testing-library/react'
import '@testing-library/jest-dom'
import {RequestStatus, PaymentMethod} from '@/Domain/Enums/ServiceRequestEnums'

const {assignAndAcceptMock, updateStatusMock, fetchWorkReportMock, fetchPreviewMock, confirmSettlementMock} = vi.hoisted(() => ({
    assignAndAcceptMock: vi.fn(),
    updateStatusMock: vi.fn(),
    fetchWorkReportMock: vi.fn(),
    fetchPreviewMock: vi.fn(),
    confirmSettlementMock: vi.fn(),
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

vi.mock('@/View/hooks/useWorkReport', () => ({
    useWorkReport: () => ({
        report: null,
        isLoading: false,
        error: null,
        fetchReport: fetchWorkReportMock,
        reset: vi.fn(),
    }),
}))

vi.mock('@/View/hooks/useSettlement', () => ({
    useSettlement: () => ({
        preview: null,
        isPreviewing: false,
        previewError: null,
        previewErrorStatus: undefined,
        isSettling: false,
        settleError: null,
        settleErrorStatus: undefined,
        fetchPreview: fetchPreviewMock,
        confirmSettlement: confirmSettlementMock,
        reset: vi.fn(),
    }),
}))

const {ManagerRequestsList} = await import('./ManagerRequestsList')

const mockWorkers = [{id: 1, name: 'John Doe'}]

const mockRequest: any = {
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

describe('ManagerRequestsList', () => {
    const mockOnRefresh = vi.fn()

    beforeEach(() => {
        assignAndAcceptMock.mockReset()
        updateStatusMock.mockReset()
        mockOnRefresh.mockReset()
    })

    it('renders service request details accurately', () => {
        render(
            <ManagerRequestsList
                requests={[mockRequest]}
                workers={mockWorkers}
                onRefresh={mockOnRefresh}
            />
        )

        expect(screen.getByText('Fix Plumbing')).toBeInTheDocument()
        expect(screen.getByText('Resident: Ali Rezai')).toBeInTheDocument()
        expect(screen.getByText('Building #12')).toBeInTheDocument()
    })

it('disables Payment Method select when task is not completed', () => {
        render(
            <ManagerRequestsList
                requests={[mockRequest]}
                workers={mockWorkers}
                onRefresh={mockOnRefresh}
            />
        )

        const selects = screen.getAllByRole('combobox')
        const paymentSelect = selects[2]

        expect(paymentSelect).toBeDisabled()
    })

    it('enables Payment Method select when task status is COMPLETED and payment is not set', () => {
        const completedRequest = { ...mockRequest, status: RequestStatus.COMPLETED }

        render(
            <ManagerRequestsList
                requests={[completedRequest]}
                workers={mockWorkers}
                onRefresh={mockOnRefresh}
            />
        )

        const selects = screen.getAllByRole('combobox')
        const paymentSelect = selects[2]

        expect(paymentSelect).not.toBeDisabled()
    })

    it('replaces Payment Method select with locked text when payment method is already submitted', () => {
        const paidRequest = {
            ...mockRequest,
            status: RequestStatus.COMPLETED,
            payment_method: PaymentMethod.SPLIT_EQUALLY,
        }

        render(
            <ManagerRequestsList
                requests={[paidRequest]}
                workers={mockWorkers}
                onRefresh={mockOnRefresh}
            />
        )

        expect(screen.getAllByRole('combobox')).toHaveLength(2)
        expect(screen.getByText('Split equally among units')).toBeInTheDocument()
    })

    it('disables View Report button when task status is not COMPLETED', () => {
        render(
            <ManagerRequestsList
                requests={[mockRequest]}
                workers={mockWorkers}
                onRefresh={mockOnRefresh}
            />
        )

        const viewReportBtn = screen.getByRole('button', { name: /View Report/i })
        expect(viewReportBtn).toBeDisabled()
    })

    it('enables View Report button when task is COMPLETED and opens ViewTaskReportModal on click', () => {
        const completedRequest = { ...mockRequest, status: RequestStatus.COMPLETED }

        render(
            <ManagerRequestsList
                requests={[completedRequest]}
                workers={mockWorkers}
                onRefresh={mockOnRefresh}
            />
        )

        const viewReportBtn = screen.getByRole('button', { name: /View Report/i })
        expect(viewReportBtn).not.toBeDisabled()

        fireEvent.click(viewReportBtn)

        expect(screen.getByText('Worker Task Report')).toBeInTheDocument()
    })
})