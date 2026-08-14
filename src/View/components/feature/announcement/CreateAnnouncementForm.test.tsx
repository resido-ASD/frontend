import {render, screen, fireEvent, waitFor} from '@testing-library/react'
import {describe, expect, it, vi, beforeEach} from 'vitest'
import '@testing-library/jest-dom'
import {CreateAnnouncementForm} from './CreateAnnouncementForm'

describe('CreateAnnouncementForm Component', () => {
    const mockOnSubmitAnnouncement = vi.fn()

    beforeEach(() => {
        vi.clearAllMocks()
    })

    it('renders form controls correctly in default state', () => {
        render(
            <CreateAnnouncementForm
                onSubmitAnnouncement={mockOnSubmitAnnouncement}
            />
        )

        expect(screen.getByText('New Announcement')).toBeInTheDocument()
        expect(screen.getByLabelText(/Title/i)).toBeInTheDocument()
        expect(screen.getByLabelText(/Description/i)).toBeInTheDocument()
        expect(screen.getByPlaceholderText('e.g., Elevator Maintenance')).toHaveValue('')
        expect(screen.getByPlaceholderText('Write announcement details...')).toHaveValue('')
        expect(screen.getByRole('button', {name: /Publish/i})).toBeEnabled()
    })

    it('shows validation error when title is empty on submit', async () => {
        render(
            <CreateAnnouncementForm
                onSubmitAnnouncement={mockOnSubmitAnnouncement}
            />
        )

        const submitBtn = screen.getByRole('button', {name: /Publish/i})
        fireEvent.click(submitBtn)

        expect(screen.getByText('Title is required.')).toBeInTheDocument()
        expect(mockOnSubmitAnnouncement).not.toHaveBeenCalled()
    })

    it('clears validation error when user types into title input', () => {
        render(
            <CreateAnnouncementForm
                onSubmitAnnouncement={mockOnSubmitAnnouncement}
            />
        )

        const titleInput = screen.getByPlaceholderText('e.g., Elevator Maintenance')
        const submitBtn = screen.getByRole('button', {name: /Publish/i})

        // Trigger validation error
        fireEvent.click(submitBtn)
        expect(screen.getByText('Title is required.')).toBeInTheDocument()

        // Type in title input
        fireEvent.change(titleInput, {target: {value: 'Water Shutdown'}})
        expect(screen.queryByText('Title is required.')).not.toBeInTheDocument()
    })

    it('submits form with correct trimmed payload and resets form fields', async () => {
        mockOnSubmitAnnouncement.mockResolvedValueOnce(undefined)

        render(
            <CreateAnnouncementForm
                onSubmitAnnouncement={mockOnSubmitAnnouncement}
            />
        )

        const titleInput = screen.getByPlaceholderText('e.g., Elevator Maintenance')
        const descInput = screen.getByPlaceholderText('Write announcement details...')
        const submitBtn = screen.getByRole('button', {name: /Publish/i})

        fireEvent.change(titleInput, {target: {value: '  Gym Cleaning  '}})
        fireEvent.change(descInput, {target: {value: '  Closed on Sunday.  '}})

        fireEvent.click(submitBtn)

        await waitFor(() => {
            expect(mockOnSubmitAnnouncement).toHaveBeenCalledTimes(1)
            expect(mockOnSubmitAnnouncement).toHaveBeenCalledWith({
                title: 'Gym Cleaning',
                description: 'Closed on Sunday.',
            })
            // Form should reset after successful submission
            expect(titleInput).toHaveValue('')
            expect(descInput).toHaveValue('')
        })
    })

    it('disables form inputs and displays loader when isSubmitting is true', () => {
        render(
            <CreateAnnouncementForm
                onSubmitAnnouncement={mockOnSubmitAnnouncement}
                isSubmitting={true}
            />
        )

        const titleInput = screen.getByPlaceholderText('e.g., Elevator Maintenance')
        const descInput = screen.getByPlaceholderText('Write announcement details...')
        const submitBtn = screen.getByRole('button', {name: /Publishing.../i})

        expect(titleInput).toBeDisabled()
        expect(descInput).toBeDisabled()
        expect(submitBtn).toBeDisabled()
    })
})