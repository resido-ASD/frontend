import {render, screen, fireEvent} from '@testing-library/react'
import {describe, expect, it, vi, beforeEach} from 'vitest'
import '@testing-library/jest-dom'
import {ViewTaskReportModal} from './ViewTaskReportModal'

// Mocking formatBudget utility
vi.mock('@/utils/formatters', () => ({
    formatBudget: vi.fn((cost: number) => `$${cost.toLocaleString()}`),
}))

describe('ViewTaskReportModal Component', () => {
    const mockOnClose = vi.fn()

    beforeEach(() => {
        vi.clearAllMocks()
    })

    it('renders nothing when isOpen is false', () => {
        render(
            <ViewTaskReportModal
                isOpen={false}
                onClose={mockOnClose}
                reportData={{finalCost: 150000}}
            />
        )

        expect(screen.queryByText('Worker Task Report')).not.toBeInTheDocument()
    })

    it('renders report details correctly when provided', () => {
        const reportData = {
            finalCost: 280000,
            description: 'Replaced main circuit breaker.',
        }

        render(
            <ViewTaskReportModal
                isOpen={true}
                onClose={mockOnClose}
                reportData={reportData}
            />
        )

        expect(screen.getByText('Worker Task Report')).toBeInTheDocument()
        expect(screen.getByText('$280,000')).toBeInTheDocument()
        expect(screen.getByText('Replaced main circuit breaker.')).toBeInTheDocument()
    })

    it('renders default fallback description when description is missing', () => {
        render(
            <ViewTaskReportModal
                isOpen={true}
                onClose={mockOnClose}
                reportData={{finalCost: 100000}}
            />
        )

        expect(screen.getByText('No additional description provided.')).toBeInTheDocument()
    })

    it('renders N/A when finalCost is undefined or missing', () => {
        render(
            <ViewTaskReportModal
                isOpen={true}
                onClose={mockOnClose}
                reportData={null}
            />
        )

        expect(screen.getByText('N/A')).toBeInTheDocument()
    })

    it('calls onClose when close button is clicked', () => {
        render(
            <ViewTaskReportModal
                isOpen={true}
                onClose={mockOnClose}
                reportData={{finalCost: 150000}}
            />
        )

        const closeBtn = screen.getByRole('button', {name: 'Close'})
        fireEvent.click(closeBtn)

        expect(mockOnClose).toHaveBeenCalledTimes(1)
    })
})