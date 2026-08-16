import { describe, expect, it, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import '@testing-library/jest-dom'
import { ReservationDetailRow } from './ReservationDetailRow'
import type { ReservationReportDetail } from '@/Domain/Entities/ReservationReport'

vi.mock('@/utils/formatters', () => ({
    formatTimeRange: vi.fn(() => 'Aug 10, 2026 · 09:00 AM – 10:00 AM'),
}))

vi.mock('@/View/components/common/StatusBadge', () => ({
    StatusBadge: ({ status }: { status: string }) => (
        <div data-testid="status-badge">{status}</div>
    ),
}))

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

describe('ReservationDetailRow Component', () => {
    it('renders the resident name, username and time range', () => {
        render(
            <ReservationDetailRow detail={mockDetail} isMarking={false} onMarkAttended={() => {}} />
        )

        expect(screen.getByText('Ali Rezaei')).toBeInTheDocument()
        expect(screen.getByText('@ali')).toBeInTheDocument()
        expect(screen.getByText('Aug 10, 2026 · 09:00 AM – 10:00 AM')).toBeInTheDocument()
        expect(screen.getByTestId('status-badge')).toHaveTextContent('confirmed')
    })

    it('shows the mark-attended button for a confirmed ended session', () => {
        const endedDetail: ReservationReportDetail = {
            ...mockDetail,
            end_time: '2000-01-01T10:00:00Z',
        }

        render(
            <ReservationDetailRow detail={endedDetail} isMarking={false} onMarkAttended={() => {}} />
        )

        expect(screen.getByRole('button', { name: /mark attended/i })).toBeInTheDocument()
    })

    it('hides the mark-attended button for a future session', () => {
        const futureDetail: ReservationReportDetail = {
            ...mockDetail,
            end_time: '2099-01-01T10:00:00Z',
        }

        render(
            <ReservationDetailRow detail={futureDetail} isMarking={false} onMarkAttended={() => {}} />
        )

        expect(screen.queryByRole('button', { name: /mark attended/i })).not.toBeInTheDocument()
    })

    it('hides the mark-attended button for an already attended reservation', () => {
        const attendedDetail: ReservationReportDetail = {
            ...mockDetail,
            status: 'attended',
            end_time: '2000-01-01T10:00:00Z',
        }

        render(
            <ReservationDetailRow detail={attendedDetail} isMarking={false} onMarkAttended={() => {}} />
        )

        expect(screen.queryByRole('button', { name: /mark attended/i })).not.toBeInTheDocument()
    })

    it('calls onMarkAttended with the detail when clicked', () => {
        const onMarkAttended = vi.fn()
        const endedDetail: ReservationReportDetail = {
            ...mockDetail,
            end_time: '2000-01-01T10:00:00Z',
        }

        render(
            <ReservationDetailRow detail={endedDetail} isMarking={false} onMarkAttended={onMarkAttended} />
        )

        fireEvent.click(screen.getByRole('button', { name: /mark attended/i }))

        expect(onMarkAttended).toHaveBeenCalledWith(endedDetail)
    })

    it('shows a marking state and disables the button while marking', () => {
        const endedDetail: ReservationReportDetail = {
            ...mockDetail,
            end_time: '2000-01-01T10:00:00Z',
        }

        render(
            <ReservationDetailRow detail={endedDetail} isMarking={true} onMarkAttended={() => {}} />
        )

        const button = screen.getByRole('button', { name: /marking/i })
        expect(button).toBeDisabled()
    })
})
