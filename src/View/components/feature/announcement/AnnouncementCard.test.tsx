import {render, screen, fireEvent} from '@testing-library/react'
import {describe, it, expect, vi} from 'vitest'

import {AnnouncementCard} from '@/View/components/feature/announcement/AnnouncementCard'
import {UserRole} from '@/Domain/Enums/UserRole'
import {AnnouncementStatus} from '@/Domain/Enums/AnnouncementEnums'

import type {ManagerAnnouncement, ResidentAnnouncement} from '@/Domain/Entities/Announcement'

vi.mock('@/utils/formatters', () => ({
    formatRequestDate: vi.fn(() => '2026-08-16'),
}))

describe('AnnouncementCard', () => {
    const residentAnnouncement: ResidentAnnouncement = {
        id: 1,
        building_id: 10,
        building_name: 'Building A',
        author_username: 'john_doe',
        title: 'Elevator Maintenance',
        content: 'Elevator will be down for maintenance.',
        published_at: '2026-08-16T10:00:00Z',
        updated_at: '2026-08-16T10:00:00Z',
    }

    const managerAnnouncement: ManagerAnnouncement = {
        ...residentAnnouncement,
        author_id: 101,
        status: AnnouncementStatus.PUBLISHED,
        created_at: '2026-08-16T10:00:00Z',
    }

    it('renders announcement title and formatted date correctly', () => {
        render(
            <AnnouncementCard
                announcement={residentAnnouncement}
                role={UserRole.RESIDENT}
            />
        )

        expect(
            screen.getByText('Elevator Maintenance')
        ).toBeInTheDocument()

        expect(
            screen.getByText('2026-08-16')
        ).toBeInTheDocument()
    })

    it('displays author username when role is RESIDENT', () => {
        render(
            <AnnouncementCard
                announcement={residentAnnouncement}
                role={UserRole.RESIDENT}
            />
        )

        expect(
            screen.getByText('john_doe')
        ).toBeInTheDocument()
    })

    it('hides sender name and shows edit/delete action buttons when role is MANAGER', () => {
        render(
            <AnnouncementCard
                announcement={managerAnnouncement}
                role={UserRole.MANAGER}
            />
        )

        expect(
            screen.queryByText('john_doe')
        ).not.toBeInTheDocument()

        expect(
            screen.getByTitle('Edit Announcement')
        ).toBeInTheDocument()

        expect(
            screen.getByTitle('Delete Announcement')
        ).toBeInTheDocument()
    })

    it('does not display edit and delete buttons when role is RESIDENT', () => {
        render(
            <AnnouncementCard
                announcement={residentAnnouncement}
                role={UserRole.RESIDENT}
            />
        )

        expect(
            screen.queryByTitle('Edit Announcement')
        ).not.toBeInTheDocument()

        expect(
            screen.queryByTitle('Delete Announcement')
        ).not.toBeInTheDocument()
    })

    it('calls onClick handler when "More info" button is clicked', () => {
        const handleClick = vi.fn()

        render(
            <AnnouncementCard
                announcement={residentAnnouncement}
                role={UserRole.RESIDENT}
                onClick={handleClick}
            />
        )

        const moreInfoButton = screen.getByRole(
            'button',
            {name: /more info/i}
        )

        fireEvent.click(moreInfoButton)

        expect(handleClick).toHaveBeenCalledTimes(1)

        expect(handleClick).toHaveBeenCalledWith(
            residentAnnouncement
        )
    })

    it('calls onEdit handler when edit button is clicked', () => {
        const handleEdit = vi.fn()
        const handleClick = vi.fn()

        render(
            <AnnouncementCard
                announcement={managerAnnouncement}
                role={UserRole.MANAGER}
                onClick={handleClick}
                onEdit={handleEdit}
            />
        )

        fireEvent.click(
            screen.getByTitle('Edit Announcement')
        )

        expect(handleEdit).toHaveBeenCalledTimes(1)

        expect(handleEdit).toHaveBeenCalledWith(
            managerAnnouncement
        )

        expect(handleClick).not.toHaveBeenCalled()
    })

    it('calls onDelete handler when delete button is clicked', () => {
        const handleDelete = vi.fn()
        const handleClick = vi.fn()

        render(
            <AnnouncementCard
                announcement={managerAnnouncement}
                role={UserRole.MANAGER}
                onClick={handleClick}
                onDelete={handleDelete}
            />
        )

        fireEvent.click(
            screen.getByTitle('Delete Announcement')
        )

        expect(handleDelete).toHaveBeenCalledTimes(1)

        expect(handleDelete).toHaveBeenCalledWith(
            managerAnnouncement
        )

        expect(handleClick).not.toHaveBeenCalled()
    })

    it('disables edit action for archived announcements', () => {
        const archivedAnnouncement: ManagerAnnouncement = {
            ...managerAnnouncement,
            status: AnnouncementStatus.ARCHIVED,
        }

        render(
            <AnnouncementCard
                announcement={archivedAnnouncement}
                role={UserRole.MANAGER}
            />
        )

        expect(
            screen.getByTitle(
                'Archived announcements cannot be edited'
            )
        ).toBeDisabled()
    })
})