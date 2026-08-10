import {render, screen, fireEvent, waitFor} from '@testing-library/react'
import {describe, expect, it, vi, beforeEach} from 'vitest'
import '@testing-library/jest-dom'
import {TaskReportModal} from './TaskReportModal'

describe('TaskReportModal Component', () => {
    const mockOnClose = vi.fn()
    const mockOnSubmit = vi.fn()

    beforeEach(() => {
        vi.clearAllMocks()
    })

    it('renders nothing when isOpen is false', () => {
        render(
            <TaskReportModal
                isOpen={false}
                onClose={mockOnClose}
                onSubmit={mockOnSubmit}
            />
        )

        expect(screen.queryByText('Submit Task Report')).not.toBeInTheDocument()
    })

    it('renders correctly in create mode when isOpen is true', () => {
        render(
            <TaskReportModal
                isOpen={true}
                onClose={mockOnClose}
                onSubmit={mockOnSubmit}
            />
        )

        expect(screen.getByText('Submit Task Report')).toBeInTheDocument()
        expect(screen.getByPlaceholderText('e.g. 150000')).toHaveValue(null)
        expect(screen.getByPlaceholderText('Add details about work done...')).toHaveValue('')
        expect(screen.getByRole('button', {name: 'Submit Report'})).toBeInTheDocument()
    })

    it('populates initial data correctly in edit mode', () => {
        const initialData = {
            finalCost: 250000,
            description: 'Fixed the pipe alignment',
        }

        render(
            <TaskReportModal
                isOpen={true}
                initialData={initialData}
                onClose={mockOnClose}
                onSubmit={mockOnSubmit}
            />
        )

        expect(screen.getByText('Edit Task Report')).toBeInTheDocument()
        expect(screen.getByPlaceholderText('e.g. 150000')).toHaveValue(250000)
        expect(screen.getByPlaceholderText('Add details about work done...')).toHaveValue('Fixed the pipe alignment')
        expect(screen.getByRole('button', {name: 'Update Report'})).toBeInTheDocument()
    })

    it('shows validation error when cost is empty or invalid', async () => {
        render(
            <TaskReportModal
                isOpen={true}
                onClose={mockOnClose}
                onSubmit={mockOnSubmit}
            />
        )

        const form = screen.getByRole('button', { name: 'Submit Report' }).closest('form')!
        fireEvent.submit(form)

        expect(screen.getByText('Please enter a valid final cost.')).toBeInTheDocument()
        expect(mockOnSubmit).not.toHaveBeenCalled()
    })

    it('calls onSubmit with correct numeric payload on valid submission', async () => {
        mockOnSubmit.mockResolvedValueOnce(undefined)

        render(
            <TaskReportModal
                isOpen={true}
                onClose={mockOnClose}
                onSubmit={mockOnSubmit}
            />
        )

        const costInput = screen.getByPlaceholderText('e.g. 150000')
        const descInput = screen.getByPlaceholderText('Add details about work done...')

        fireEvent.change(costInput, {target: {value: '180000'}})
        fireEvent.change(descInput, {target: {value: '  Replaced worn valve  '}})

        const submitBtn = screen.getByRole('button', {name: 'Submit Report'})
        fireEvent.click(submitBtn)

        await waitFor(() => {
            expect(mockOnSubmit).toHaveBeenCalledWith({
                finalCost: 180000,
                description: 'Replaced worn valve',
            })
            expect(mockOnClose).toHaveBeenCalledTimes(1)
        })
    })

    it('displays submission error message when onSubmit fails', async () => {
        mockOnSubmit.mockRejectedValueOnce(new Error('Server error occurred'))

        render(
            <TaskReportModal
                isOpen={true}
                onClose={mockOnClose}
                onSubmit={mockOnSubmit}
            />
        )

        fireEvent.change(screen.getByPlaceholderText('e.g. 150000'), {target: {value: '100'}})
        fireEvent.click(screen.getByRole('button', {name: 'Submit Report'}))

        await waitFor(() => {
            expect(screen.getByText('Server error occurred')).toBeInTheDocument()
        })
    })

    it('disables buttons during submitting state', () => {
        render(
            <TaskReportModal
                isOpen={true}
                isSubmitting={true}
                onClose={mockOnClose}
                onSubmit={mockOnSubmit}
            />
        )

        expect(screen.getByRole('button', {name: 'Submitting...'})).toBeDisabled()
        expect(screen.getByRole('button', {name: 'Cancel'})).toBeDisabled()
    })

    it('calls onClose when cancel or close button is clicked', () => {
        render(
            <TaskReportModal
                isOpen={true}
                onClose={mockOnClose}
                onSubmit={mockOnSubmit}
            />
        )

        fireEvent.click(screen.getByRole('button', {name: 'Cancel'}))
        expect(mockOnClose).toHaveBeenCalledTimes(1)
    })
})