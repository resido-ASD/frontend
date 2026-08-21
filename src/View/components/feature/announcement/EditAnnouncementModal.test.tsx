import {render, screen, fireEvent, waitFor} from '@testing-library/react'
import {describe, it, expect, vi} from 'vitest'
import {EditAnnouncementModal} from '@/View/components/feature/announcement/EditAnnouncementModal'
import {AnnouncementStatus} from '@/Domain/Enums/AnnouncementEnums'
import type {ManagerAnnouncement} from '@/Domain/Entities/Announcement'

describe('EditAnnouncementModal', () => {
    const mockAnnouncement: ManagerAnnouncement = {
        id: 1,
        building_id: 10,
        building_name: 'Building A',
        author_id: 101,
        author_username: 'manager_user',
        title: 'Initial Title',
        content: 'Initial Description',
        status: AnnouncementStatus.PUBLISHED,
        published_at: '2026-08-16T10:00:00Z',
        created_at: '2026-08-16T10:00:00Z',
        updated_at: '2026-08-16T10:00:00Z',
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

        const titleInput = screen.getByLabelText(
            /title/i
        ) as HTMLInputElement

        const contentInput = screen.getByLabelText(
            /description/i
        ) as HTMLTextAreaElement

        expect(titleInput.value).toBe(
            'Initial Title'
        )

        expect(contentInput.value).toBe(
            'Initial Description'
        )
    })

    it('shows validation error when title is empty on submit', () => {
        render(
            <EditAnnouncementModal
                isOpen={true}
                onClose={vi.fn()}
                announcement={mockAnnouncement}
                onUpdateAnnouncement={vi.fn()}
            />
        )

        const titleInput =
            screen.getByLabelText(/title/i)

        fireEvent.change(titleInput, {
            target: {value: '   '},
        })

        fireEvent.click(
            screen.getByRole('button', {
                name: /^save$/i,
            })
        )

        expect(
            screen.getByText('Title is required.')
        ).toBeInTheDocument()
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

        const titleInput =
            screen.getByLabelText(/title/i)

        fireEvent.change(titleInput, {
            target: {value: ''},
        })

        fireEvent.click(
            screen.getByRole('button', {
                name: /^save$/i,
            })
        )

        expect(
            screen.getByText('Title is required.')
        ).toBeInTheDocument()

        fireEvent.change(titleInput, {
            target: {value: 'New Title'},
        })

        expect(
            screen.queryByText('Title is required.')
        ).not.toBeInTheDocument()
    })

    it('calls onUpdateAnnouncement with content and closes modal when form is valid', async () => {
        const handleUpdate =
            vi.fn().mockResolvedValue(undefined)

        const handleClose = vi.fn()

        render(
            <EditAnnouncementModal
                isOpen={true}
                onClose={handleClose}
                announcement={mockAnnouncement}
                onUpdateAnnouncement={handleUpdate}
            />
        )

        fireEvent.change(
            screen.getByLabelText(/title/i),
            {
                target: {
                    value: 'Updated Title',
                },
            }
        )

        fireEvent.change(
            screen.getByLabelText(/description/i),
            {
                target: {
                    value: 'Updated Description',
                },
            }
        )

        fireEvent.click(
            screen.getByRole('button', {
                name: /^save$/i,
            })
        )

        await waitFor(() => {
            expect(handleUpdate).toHaveBeenCalledTimes(1)
        })

        expect(handleUpdate).toHaveBeenCalledWith({
            title: 'Updated Title',
            content: 'Updated Description',
        })

        await waitFor(() => {
            expect(handleClose).toHaveBeenCalledTimes(1)
        })
    })

    it('calls onClose when Cancel button is clicked', () => {
        const handleClose = vi.fn()

        render(
            <EditAnnouncementModal
                isOpen={true}
                onClose={handleClose}
                announcement={mockAnnouncement}
                onUpdateAnnouncement={vi.fn()}
            />
        )

        fireEvent.click(
            screen.getByRole('button', {
                name: /cancel/i,
            })
        )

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

        expect(
            screen.getByText('Saving...')
        ).toBeInTheDocument()

        const titleInput =
            screen.getByLabelText(/title/i)

        const contentInput =
            screen.getByLabelText(/description/i)

        const cancelButton =
            screen.getByRole('button', {
                name: /cancel/i,
            })

        const saveButton =
            screen.getByRole('button', {
                name: /saving\.\.\./i,
            })

        expect(titleInput).toBeDisabled()
        expect(contentInput).toBeDisabled()
        expect(cancelButton).toBeDisabled()
        expect(saveButton).toBeDisabled()
    })
})