import {render, screen, fireEvent} from '@testing-library/react'
import {describe, expect, it, vi, beforeEach} from 'vitest'
import '@testing-library/jest-dom'
import {WorkerRequestsList} from './WorkerRequestsList'
import type {ServiceRequest} from '@/Domain/Entities/ServiceRequest'

// Mocking External Hooks & Services
const mockRefetch = vi.fn()
const mockUpdateStatus = vi.fn()
const mockSubmitReport = vi.fn()

vi.mock('@/Infrastructure/Services/AuthService', () => ({
    authService: {
        getUser: vi.fn(() => ({id: 99, role: 'service_worker', firstName: 'Worker', lastName: 'User'})),
    },
}))

vi.mock('@/View/hooks/useAssignedServiceRequests', () => ({
    useAssignedServiceRequests: vi.fn(),
}))

vi.mock('@/View/hooks/useUpdateStatus', () => ({
    useUpdateStatus: () => ({
        updateStatus: mockUpdateStatus,
        isUpdating: false,
    }),
}))

vi.mock('@/View/hooks/useSubmitTaskReport', () => ({
    useSubmitTaskReport: () => ({
        submitReport: mockSubmitReport,
        isSubmitting: false,
    }),
}))

// Import mock implementation target
import {useAssignedServiceRequests} from '@/View/hooks/useAssignedServiceRequests'

// Sample Data Creation
const mockPendingRequest: ServiceRequest = {
    id: 101,
    title: 'Fix Leaking Pipe',
    description: 'Kitchen sink pipe is leaking under cabinet.',
    status: 'pending',
    building_id: 12,
    unit_id: 402,
    payment_method: null,
    budget: 200000,
    assigned_worker: null,
    created_at: '2026-08-01T10:00:00Z',
    updated_at: '2026-08-01T10:00:00Z',
    resident: {
        id: 10,
        firstName: 'John',
        lastName: 'Doe',
        email: 'john@example.com',
        username: 'johndoe',
        role: 'resident',
    },
}

const mockCompletedRequest: ServiceRequest = {
    ...mockPendingRequest,
    id: 102,
    title: 'Repair Main Elevator',
    status: 'completed',
}

describe('WorkerRequestsList Component', () => {
    beforeEach(() => {
        vi.clearAllMocks()
    })

    it('renders loading spinner when data is loading', () => {
        vi.mocked(useAssignedServiceRequests).mockReturnValue({
            requests: [],
            isLoading: true,
            error: null,
            refetch: mockRefetch,
        })

        render(<WorkerRequestsList/>)

        // Lucide loader should be rendered
        const loader = document.querySelector('.animate-spin')
        expect(loader).toBeInTheDocument()
    })

    it('renders error message when error occurs', () => {
        vi.mocked(useAssignedServiceRequests).mockReturnValue({
            requests: [],
            isLoading: false,
            error: 'Failed to fetch tasks',
            refetch: mockRefetch,
        })

        render(<WorkerRequestsList/>)

        expect(screen.getByText(/Error loading your tasks: Failed to fetch tasks/i)).toBeInTheDocument()
    })

    it('renders empty state message when requests list is empty', () => {
        vi.mocked(useAssignedServiceRequests).mockReturnValue({
            requests: [],
            isLoading: false,
            error: null,
            refetch: mockRefetch,
        })

        render(<WorkerRequestsList/>)

        expect(screen.getByText('No tasks assigned to you yet.')).toBeInTheDocument()
        expect(screen.getByText('Tasks: 0')).toBeInTheDocument()
    })

    it('renders task card details correctly', () => {
        vi.mocked(useAssignedServiceRequests).mockReturnValue({
            requests: [mockPendingRequest],
            isLoading: false,
            error: null,
            refetch: mockRefetch,
        })

        render(<WorkerRequestsList/>)

        expect(screen.getByText('Fix Leaking Pipe')).toBeInTheDocument()
        expect(screen.getByText('Kitchen sink pipe is leaking under cabinet.')).toBeInTheDocument()
        expect(screen.getByText(/Resident: John Doe/i)).toBeInTheDocument()
        expect(screen.getByText(/Building #12/i)).toBeInTheDocument()
        expect(screen.getByText(/Unit #402/i)).toBeInTheDocument()
    })

    it('disables Submit Report button for non-completed tasks', () => {
        vi.mocked(useAssignedServiceRequests).mockReturnValue({
            requests: [mockPendingRequest],
            isLoading: false,
            error: null,
            refetch: mockRefetch,
        })

        render(<WorkerRequestsList/>)

        const reportBtn = screen.getByRole('button', {name: /Submit Report/i})
        expect(reportBtn).toBeDisabled()
    })

    it('enables Submit Report button for completed tasks and opens TaskReportModal', () => {
        vi.mocked(useAssignedServiceRequests).mockReturnValue({
            requests: [mockCompletedRequest],
            isLoading: false,
            error: null,
            refetch: mockRefetch,
        })

        render(<WorkerRequestsList/>)

        const reportBtn = screen.getByRole('button', {name: /Submit Report/i})
        expect(reportBtn).not.toBeDisabled()

        fireEvent.click(reportBtn)

        // Modal header should pop up
        expect(screen.getByText('Submit Task Report')).toBeInTheDocument()
    })

    it('shows "Edit Report" button label if request already has a report', () => {
        const requestWithReport = {
            ...mockCompletedRequest,
            report: {finalCost: 150000, description: 'Done'},
        } as any

        vi.mocked(useAssignedServiceRequests).mockReturnValue({
            requests: [requestWithReport],
            isLoading: false,
            error: null,
            refetch: mockRefetch,
        })

        render(<WorkerRequestsList/>)

        expect(screen.getByRole('button', {name: /Edit Report/i})).toBeInTheDocument()
    })
})