import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom'
import { RequestCard } from './RequestCard'
import type { ServiceRequest } from '@/Domain/Entities/ServiceRequest'

// Mocking helper formatters to ensure predictable test output
vi.mock('@/utils/formatters', () => ({
    formatRequestDate: vi.fn(() => 'Jan 15, 2026'),
    getUserFullName: vi.fn((user) => (user ? `${user.first_name} ${user.last_name}` : '')),
    formatBudget: vi.fn((budget) => (budget ? `$${budget}` : null)),
}))

// Mocking child UI components
vi.mock('@/View/components/common/StatusBadge', () => ({
    StatusBadge: ({ status }: { status: string }) => <div data-testid="status-badge">{status}</div>,
}))

vi.mock('@/View/components/common/PaymentMethodBadge', () => ({
    PaymentMethodBadge: ({ paymentMethod }: { paymentMethod: string }) => (
        <div data-testid="payment-badge">{paymentMethod}</div>
    ),
}))

const mockRequestBase: ServiceRequest = {
    id: 1,
    title: 'Fix Plumbing Issues',
    description: 'Water leak under the kitchen sink.',
    status: 'pending' as any,
    payment_method: 'online' as any,
    building_id: 12,
    created_at: '2026-01-15T10:00:00Z',
    updated_at: '2026-01-15T10:00:00Z',
    category: 'plumbing' as any,
    priority: 'high' as any,
    resident: {
        id: 10,
        first_name: 'John',
        last_name: 'Doe',
        email: 'john@example.com',
        username: 'johndoe',
        role: 'resident' as any,
    },
} as ServiceRequest

describe('RequestCard Component', () => {
    it('renders request details correctly with minimal optional data', () => {
        render(<RequestCard request={mockRequestBase} />)

        expect(screen.getByText('Fix Plumbing Issues')).toBeInTheDocument()
        expect(screen.getByText('Water leak under the kitchen sink.')).toBeInTheDocument()
        expect(screen.getByText('John Doe')).toBeInTheDocument()
        expect(screen.getByText('Building #12')).toBeInTheDocument()
        expect(screen.getByText('Jan 15, 2026')).toBeInTheDocument()

        // Badges render check
        expect(screen.getByTestId('status-badge')).toHaveTextContent('pending')
        expect(screen.getByTestId('payment-badge')).toHaveTextContent('online')

        // Optional fields should NOT be in document
        expect(screen.queryByText(/Unit #/i)).not.toBeInTheDocument()
        expect(screen.queryByText(/Assigned:/i)).not.toBeInTheDocument()
        expect(screen.queryByText(/Budget:/i)).not.toBeInTheDocument()
    })

    it('renders unit_id, assigned_worker, and budget when provided', () => {
        const fullRequest: ServiceRequest = {
            ...mockRequestBase,
            unit_id: 402,
            budget: 150,
            assigned_worker: {
                id: 20,
                first_name: 'Alex',
                last_name: 'Smith',
                email: 'alex@example.com',
                username: 'alexsmith',
                role: 'worker' as any,
            },
        } as ServiceRequest

        render(<RequestCard request={fullRequest} />)

        expect(screen.getByText('Unit #402')).toBeInTheDocument()
        expect(screen.getByText('Assigned: Alex Smith')).toBeInTheDocument()
        expect(screen.getByText('Budget: $150')).toBeInTheDocument()
    })
})