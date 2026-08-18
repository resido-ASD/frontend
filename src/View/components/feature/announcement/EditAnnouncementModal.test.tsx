import {render, screen, fireEvent, waitFor} from '@testing-library/react'
import {describe, it, expect, vi} from 'vitest'
import {EditAnnouncementModal} from "@/View/components/feature/announcement/EditAnnouncementModal.tsx";
import type {Announcement} from '@/Domain/Entities/Announcement'

describe('EditAnnouncementModal', () => {
    const mockAnnouncement: Announcement = {
        id: 1,
        title: 'Initial Title',
        description: 'Initial Description',
        status: 'published',
        created_at: '2026-08-16T10:00:00Z',
        published_at: '2026-08-16T10:00:00Z',
    }

    it('renders nothing when isOpen is false', () => {
        const {container} = render(
            <EditAnnouncementModal
                isOpen={false}
                onClose={vi.fn()}
                announcement={mockAnnouncement}
                onUpdateAnnouncement={vi.fn()}
            />
        )

        expect(container).toBeEmptyDOMElement()
    })

    it('renders nothing when announcement is null', () => {
        const {container} = render(
            <EditAnnouncementModal
                isOpen={true}
                onClose={vi.fn()}
                announcement={null}
                onUpdateAnnouncement={vi.fn()}
            />
        )

        expect(container).toBeEmptyDOMElement()
    })

    it('populates initial form fields from announcement prop', () => {
        render(
            <EditAnnouncementModal
                isOpen={true}
                onClose={vi.fn()}
                announcement={mockAnnouncement}
                onUpdateAnnouncement={vi.fn()}
            />
        )

        const titleInput = screen.getByLabelText(/title/i) as HTMLInputElement
        const descInput = screen.getByLabelText(/description/i) as HTMLTextAreaElement

        expect(titleInput.value).toBe('Initial Title')
        expect(descInput.value).toBe('Initial Description')
    })

    it('shows validation error when title is empty on submit', async () => {
        render(
            <EditAnnouncementModal
                isOpen={true}
                onClose={vi.fn()}
                announcement={mockAnnouncement}
                onUpdateAnnouncement={vi.fn()}
            />
        )

        const titleInput = screen.getByLabelText(/title/i)
        fireEvent.change(titleInput, {target: {value: '   '}})

        const saveButton = screen.getByRole('button', {name: /^save$/i})
        fireEvent.click(saveButton)

        expect(screen.getByText('Title is required.')).toBeInTheDocument()
    })

    it('clears validation error when user types into title field', () => {
        render(
            <EditAnnouncementModal
                isOpen={true}
                onClose={vi.fn()}
                announcement={mockAnnouncement}
                onUpdateAnnouncement={vi.fn()}
            />
        )

        const titleInput = screen.getByLabelText(/title/i)
        fireEvent.change(titleInput, {target: {value: ''}})

        const saveButton = screen.getByRole('button', {name: /^save$/i})
        fireEvent.click(saveButton)

        expect(screen.getByText('Title is required.')).toBeInTheDocument()

        fireEvent.change(titleInput, {target: {value: 'New Title'}})
        expect(screen.queryByText('Title is required.')).not.toBeInTheDocument()
    })

    it('calls onUpdateAnnouncement and onClose when valid form is submitted', async () => {
        const handleUpdate = vi.fn().mockResolvedValue(undefined)
        const handleClose = vi.fn()

        render(
            <EditAnnouncementModal
                isOpen={true}
                onClose={handleClose}
                announcement={mockAnnouncement}
                onUpdateAnnouncement={handleUpdate}
            />
        )

        const titleInput = screen.getByLabelText(/title/i)
        const descInput = screen.getByLabelText(/description/i)

        fireEvent.change(titleInput, {target: {value: 'Updated Title'}})
        fireEvent.change(descInput, {target: {value: 'Updated Description'}})

        const saveButton = screen.getByRole('button', {name: /^save$/i})
        fireEvent.click(saveButton)

        expect(handleUpdate).toHaveBeenCalledTimes(1)
        expect(handleUpdate).toHaveBeenCalledWith({
            title: 'Updated Title',
            description: 'Updated Description',
        })

        await waitFor(() => {
            expect(handleClose).toHaveBeenCalledTimes(1)
        })
    })

    it('calls onClose when Cancel button or X icon is clicked', () => {
        const handleClose = vi.fn()

        render(
            <EditAnnouncementModal
                isOpen={true}
                onClose={handleClose}
                announcement={mockAnnouncement}
                onUpdateAnnouncement={vi.fn()}
            />
        )

        const cancelButton = screen.getByRole('button', {name: /cancel/i})
        fireEvent.click(cancelButton)

        expect(handleClose).toHaveBeenCalledTimes(1)
    })

    it('disables input fields and buttons during submission', () => {
        render(
            <EditAnnouncementModal
                isOpen={true}
                onClose={vi.fn()}
                announcement={mockAnnouncement}
                onUpdateAnnouncement={vi.fn()}
                isSubmitting={true}
            />
        )

        expect(screen.getByText('Saving...')).toBeInTheDocument()

        const titleInput = screen.getByLabelText(/title/i)
        const descInput = screen.getByLabelText(/description/i)
        const cancelButton = screen.getByRole('button', {name: /cancel/i})
        const saveButton = screen.getByRole('button', {name: /saving\.\.\./i})

        expect(titleInput).toBeDisabled()
        expect(descInput).toBeDisabled()
        expect(cancelButton).toBeDisabled()
        expect(saveButton).toBeDisabled()
    })
})