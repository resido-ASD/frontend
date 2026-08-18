import {render, screen, fireEvent} from '@testing-library/react'
import {describe, it, expect, vi} from 'vitest'
import {DeleteAnnouncementModal} from "@/View/components/feature/announcement/DeleteAnnouncementModal.tsx";

describe('DeleteAnnouncementModal', () => {
    it('renders nothing when isOpen is false', () => {
        const {container} = render(
            <DeleteAnnouncementModal
                isOpen={false}
                onClose={vi.fn()}
                onConfirm={vi.fn()}
            />
        )

        expect(container).toBeEmptyDOMElement()
    })

    it('renders title, text, cancel and confirm buttons correctly when isOpen is true', () => {
        render(
            <DeleteAnnouncementModal
                isOpen={true}
                onClose={vi.fn()}
                onConfirm={vi.fn()}
            />
        )

        expect(screen.getByText('Delete Announcement')).toBeInTheDocument()
        expect(
            screen.getByText('Are you sure you want to delete this announcement?')
        ).toBeInTheDocument()
        expect(screen.getByText('This action cannot be undone.')).toBeInTheDocument()
        expect(screen.getByRole('button', {name: /cancel/i})).toBeInTheDocument()
        expect(screen.getByRole('button', {name: /^delete$/i})).toBeInTheDocument()
    })

    it('calls onClose when Cancel button or X icon is clicked', () => {
        const handleClose = vi.fn()

        render(
            <DeleteAnnouncementModal
                isOpen={true}
                onClose={handleClose}
                onConfirm={vi.fn()}
            />
        )

        // Click Cancel button
        const cancelButton = screen.getByRole('button', {name: /cancel/i})
        fireEvent.click(cancelButton)
        expect(handleClose).toHaveBeenCalledTimes(1)

        // Click X icon button
        const buttons = screen.getAllByRole('button')
        const xButton = buttons[0]
        fireEvent.click(xButton)
        expect(handleClose).toHaveBeenCalledTimes(2)
    })

    it('calls onConfirm when Delete button is clicked', () => {
        const handleConfirm = vi.fn()

        render(
            <DeleteAnnouncementModal
                isOpen={true}
                onClose={vi.fn()}
                onConfirm={handleConfirm}
            />
        )

        const deleteButton = screen.getByRole('button', {name: /^delete$/i})
        fireEvent.click(deleteButton)

        expect(handleConfirm).toHaveBeenCalledTimes(1)
    })

    it('disables buttons and shows loading text when isDeleting is true', () => {
        render(
            <DeleteAnnouncementModal
                isOpen={true}
                onClose={vi.fn()}
                onConfirm={vi.fn()}
                isDeleting={true}
            />
        )

        expect(screen.getByText('Deleting...')).toBeInTheDocument()

        const cancelButton = screen.getByRole('button', {name: /cancel/i})
        const deleteButton = screen.getByRole('button', {name: /deleting\.\.\./i})
        const xButton = screen.getAllByRole('button')[0]

        expect(cancelButton).toBeDisabled()
        expect(deleteButton).toBeDisabled()
        expect(xButton).toBeDisabled()
    })
})