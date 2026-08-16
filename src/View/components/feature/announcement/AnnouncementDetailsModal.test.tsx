import {render, screen, fireEvent} from '@testing-library/react'
import {describe, it, expect, vi} from 'vitest'
import {AnnouncementDetailsModal} from "@/View/components/feature/announcement/AnnouncementDetailsModal.tsx";
import {UserRole} from '@/Domain/Enums/UserRole'
import type {Announcement} from '@/Domain/Entities/Announcement'

// Mocking formatters to return a deterministic date string
vi.mock('@/utils/formatters', () => ({
    formatRequestDate: vi.fn(() => '2026-08-16'),
}))

describe('AnnouncementDetailsModal', () => {
    const mockAnnouncement: Announcement = {
        id: 1,
        title: 'Building Maintenance',
        description: 'Water supply will be temporarily shut down.',
        status: 'published',
        created_at: '2026-08-16T10:00:00Z',
        published_at: '2026-08-16T10:00:00Z',
        created_by: {
            id: 101,
            firstName: 'Jane',
            lastName: 'Smith',
        },
    }

    it('renders nothing when isOpen is false', () => {
        const {container} = render(
            <AnnouncementDetailsModal
                isOpen={false}
                onClose={vi.fn()}
                announcement={mockAnnouncement}
                role={UserRole.RESIDENT}
            />
        )

        expect(container).toBeEmptyDOMElement()
    })

    it('renders nothing when announcement is null', () => {
        const {container} = render(
            <AnnouncementDetailsModal
                isOpen={true}
                onClose={vi.fn()}
                announcement={null}
                role={UserRole.RESIDENT}
            />
        )

        expect(container).toBeEmptyDOMElement()
    })

    it('renders title, description, formatted date and sender name correctly for RESIDENT', () => {
        render(
            <AnnouncementDetailsModal
                isOpen={true}
                onClose={vi.fn()}
                announcement={mockAnnouncement}
                role={UserRole.RESIDENT}
            />
        )

        expect(screen.getByText('Building Maintenance')).toBeInTheDocument()
        expect(screen.getByText('Water supply will be temporarily shut down.')).toBeInTheDocument()
        expect(screen.getByText('2026-08-16')).toBeInTheDocument()
        expect(screen.getByText('Jane Smith')).toBeInTheDocument()
    })

    it('hides sender name when role is MANAGER', () => {
        render(
            <AnnouncementDetailsModal
                isOpen={true}
                onClose={vi.fn()}
                announcement={mockAnnouncement}
                role={UserRole.MANAGER}
            />
        )

        expect(screen.getByText('Building Maintenance')).toBeInTheDocument()
        expect(screen.queryByText('Jane Smith')).not.toBeInTheDocument()
    })

    it('displays fallback message when announcement description is empty', () => {
        const announcementWithoutDesc: Announcement = {
            ...mockAnnouncement,
            description: undefined,
        }

        render(
            <AnnouncementDetailsModal
                isOpen={true}
                onClose={vi.fn()}
                announcement={announcementWithoutDesc}
                role={UserRole.RESIDENT}
            />
        )

        expect(screen.getByText('No additional description provided.')).toBeInTheDocument()
    })

    it('calls onClose handler when close button is clicked', () => {
        const handleClose = vi.fn()

        render(
            <AnnouncementDetailsModal
                isOpen={true}
                onClose={handleClose}
                announcement={mockAnnouncement}
                role={UserRole.RESIDENT}
            />
        )

        // The close button has an X icon
        const closeButton = screen.getByRole('button')
        fireEvent.click(closeButton)

        expect(handleClose).toHaveBeenCalledTimes(1)
    })
})