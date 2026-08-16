import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom'
import { ManagerSessionRow } from './ManagerSessionRow'
import type { ManagedAmenitySession } from '@/Domain/Entities/Amenity'

vi.mock('@/utils/formatters', () => ({
    formatTimeRange: vi.fn(() => 'Aug 11, 2026 · 08:00 AM – 09:00 AM'),
}))

vi.mock('@/View/components/common/StatusBadge', () => ({
    StatusBadge: ({ status }: { status: string }) => (
        <div data-testid="status-badge">{status}</div>
    ),
}))

const mockSession: ManagedAmenitySession = {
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
}

describe('ManagerSessionRow Component', () => {
    it('renders the amenity, building and time range', () => {
        render(<ManagerSessionRow session={mockSession} />)

        expect(screen.getByText('Pool')).toBeInTheDocument()
        expect(screen.getByText('A')).toBeInTheDocument()
        expect(screen.getByText('Aug 11, 2026 · 08:00 AM – 09:00 AM')).toBeInTheDocument()
        expect(screen.getByTestId('status-badge')).toHaveTextContent('active')
    })
})
