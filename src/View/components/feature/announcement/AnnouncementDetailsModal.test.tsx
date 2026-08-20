import {render, screen, fireEvent} from '@testing-library/react'
import {describe, it, expect, vi} from 'vitest'

import {AnnouncementDetailsModal} from '@/View/components/feature/announcement/AnnouncementDetailsModal'
import {UserRole} from '@/Domain/Enums/UserRole'
import {AnnouncementStatus} from '@/Domain/Enums/AnnouncementEnums'

import type {ManagerAnnouncement, ResidentAnnouncement} from '@/Domain/Entities/Announcement'

vi.mock('@/utils/formatters', () => ({
    formatRequestDate: vi.fn(() => '2026-08-16'),
}))

describe('AnnouncementDetailsModal', () => {
    const residentAnnouncement: ResidentAnnouncement = {
        id: 1,
        building_id: 10,
        building_name: 'Building A',
        author_username: 'jane_smith',
        title: 'Building Maintenance',
        content:
            'Water supply will be temporarily shut down.',
        published_at: '2026-08-16T10:00:00Z',
        updated_at: '2026-08-16T10:00:00Z',
    }

    const managerAnnouncement: ManagerAnnouncement = {
        ...residentAnnouncement,
        author_id: 101,
        status: AnnouncementStatus.PUBLISHED,
        created_at: '2026-08-16T10:00:00Z',
    }

    it('renders nothing when isOpen is false', () => {
        const {container} = render(
            <AnnouncementDetailsModal
                isOpen={false}
                onClose={vi.fn()}
                announcement={residentAnnouncement}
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

    it('renders title, content, formatted date and sender name correctly for RESIDENT', () => {
        render(
            <AnnouncementDetailsModal
                isOpen={true}
                onClose={vi.fn()}
                announcement={residentAnnouncement}
                role={UserRole.RESIDENT}
            />
        )

        expect(
            screen.getByText('Building Maintenance')
        ).toBeInTheDocument()

        expect(
            screen.getByText(
                'Water supply will be temporarily shut down.'
            )
        ).toBeInTheDocument()

        expect(
            screen.getByText('2026-08-16')
        ).toBeInTheDocument()

        expect(
            screen.getByText('jane_smith')
        ).toBeInTheDocument()
    })

    it('hides sender name when role is MANAGER', () => {
        render(
            <AnnouncementDetailsModal
                isOpen={true}
                onClose={vi.fn()}
                announcement={managerAnnouncement}
                role={UserRole.MANAGER}
            />
        )

        expect(
            screen.getByText('Building Maintenance')
        ).toBeInTheDocument()

        expect(
            screen.queryByText('jane_smith')
        ).not.toBeInTheDocument()
    })

    it('displays fallback message when announcement content is empty', () => {
        const announcementWithoutContent: ResidentAnnouncement =
            {
                ...residentAnnouncement,
                content: '',
            }

        render(
            <AnnouncementDetailsModal
                isOpen={true}
                onClose={vi.fn()}
                announcement={announcementWithoutContent}
                role={UserRole.RESIDENT}
            />
        )

        expect(
            screen.getByText(
                'No additional description provided.'
            )
        ).toBeInTheDocument()
    })

    it('calls onClose handler when close button is clicked', () => {
        const handleClose = vi.fn()

        render(
            <AnnouncementDetailsModal
                isOpen={true}
                onClose={handleClose}
                announcement={residentAnnouncement}
                role={UserRole.RESIDENT}
            />
        )

        fireEvent.click(
            screen.getByRole('button')
        )

        expect(handleClose).toHaveBeenCalledTimes(1)
    })
})