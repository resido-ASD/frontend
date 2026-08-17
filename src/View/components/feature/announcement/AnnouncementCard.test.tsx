import {render, screen, fireEvent} from '@testing-library/react'
import {describe, it, expect, vi} from 'vitest'
import {AnnouncementCard} from "@/View/components/feature/announcement/AnnouncementCard.tsx";
import {UserRole} from '@/Domain/Enums/UserRole'
import type {Announcement} from '@/Domain/Entities/Announcement'

// Mocking formatters to return a deterministic date string
vi.mock('@/utils/formatters', () => ({
    formatRequestDate: vi.fn(() => '2026-08-16'),
}))

describe('AnnouncementCard', () => {
    const mockAnnouncement: Announcement = {
        id: 1,
        title: 'Elevator Maintenance',
        description: 'Elevator will be down for maintenance.',
        status: 'published',
        created_at: '2026-08-16T10:00:00Z',
        published_at: '2026-08-16T10:00:00Z',
        created_by: {
            id: 101,
            firstName: 'John',
            lastName: 'Doe',
        },
    } as Announcement

    it('renders announcement title and formatted date correctly', () => {
        render(<AnnouncementCard announcement={mockAnnouncement} role={UserRole.RESIDENT}/>)

        expect(screen.getByText('Elevator Maintenance')).toBeInTheDocument()
        expect(screen.getByText('2026-08-16')).toBeInTheDocument()
    })

    it('displays sender name when role is RESIDENT and created_by exists', () => {
        render(<AnnouncementCard announcement={mockAnnouncement} role={UserRole.RESIDENT}/>)

        expect(screen.getByText('John Doe')).toBeInTheDocument()
    })

    it('hides sender name and shows edit/delete action buttons when role is MANAGER', () => {
        render(<AnnouncementCard announcement={mockAnnouncement} role={UserRole.MANAGER}/>)

        // Sender name should be hidden for manager
        expect(screen.queryByText('John Doe')).not.toBeInTheDocument()

        // Action buttons should be visible
        expect(screen.getByTitle('Edit Announcement')).toBeInTheDocument()
        expect(screen.getByTitle('Delete Announcement')).toBeInTheDocument()
    })

    it('does not display edit and delete buttons when role is RESIDENT', () => {
        render(<AnnouncementCard announcement={mockAnnouncement} role={UserRole.RESIDENT}/>)

        expect(screen.queryByTitle('Edit Announcement')).not.toBeInTheDocument()
        expect(screen.queryByTitle('Delete Announcement')).not.toBeInTheDocument()
    })

    it('calls onClick handler when "More info" button is clicked', () => {
        const handleClick = vi.fn()
        render(
            <AnnouncementCard
                announcement={mockAnnouncement}
                role={UserRole.RESIDENT}
                onClick={handleClick}
            />
        )

        const moreInfoBtn = screen.getByRole('button', {name: /more info/i})
        fireEvent.click(moreInfoBtn)

        expect(handleClick).toHaveBeenCalledTimes(1)
        expect(handleClick).toHaveBeenCalledWith(mockAnnouncement)
    })

    it('calls onEdit handler and stops event propagation when edit button is clicked', () => {
        const handleEdit = vi.fn()
        const handleClick = vi.fn()

        render(
            <AnnouncementCard
                announcement={mockAnnouncement}
                role={UserRole.MANAGER}
                onClick={handleClick}
                onEdit={handleEdit}
            />
        )

        const editBtn = screen.getByTitle('Edit Announcement')
        fireEvent.click(editBtn)

        expect(handleEdit).toHaveBeenCalledTimes(1)
        expect(handleEdit).toHaveBeenCalledWith(mockAnnouncement)
        expect(handleClick).not.toHaveBeenCalled()
    })

    it('calls onDelete handler and stops event propagation when delete button is clicked', () => {
        const handleDelete = vi.fn()
        const handleClick = vi.fn()

        render(
            <AnnouncementCard
                announcement={mockAnnouncement}
                role={UserRole.MANAGER}
                onClick={handleClick}
                onDelete={handleDelete}
            />
        )

        const deleteBtn = screen.getByTitle('Delete Announcement')
        fireEvent.click(deleteBtn)

        expect(handleDelete).toHaveBeenCalledTimes(1)
        expect(handleDelete).toHaveBeenCalledWith(mockAnnouncement)
        expect(handleClick).not.toHaveBeenCalled()
    })
})