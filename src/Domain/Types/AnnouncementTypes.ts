import type {
    ManagerAnnouncement,
    ResidentAnnouncement,
    UpdateAnnouncementInput,
} from '@/Domain/Entities/Announcement'
import type {UserRole} from '@/Domain/Enums/UserRole'

export type AnnouncementView =
    | ManagerAnnouncement
    | ResidentAnnouncement

export interface AnnouncementCardProps {
    announcement: AnnouncementView
    role?: UserRole | string
    onClick?: (announcement: AnnouncementView) => void
    onEdit?: (announcement: ManagerAnnouncement) => void
    onDelete?: (announcement: ManagerAnnouncement) => void
}

export interface AnnouncementDetailsModalProps {
    isOpen: boolean
    onClose: () => void
    announcement: AnnouncementView | null
    role?: UserRole | string
}

export interface DeleteAnnouncementModalProps {
    isOpen: boolean
    onClose: () => void
    onConfirm: () => void
    isDeleting?: boolean
}

export interface EditAnnouncementModalProps {
    isOpen: boolean
    onClose: () => void
    announcement: ManagerAnnouncement | null
    onUpdateAnnouncement: (
        data: UpdateAnnouncementInput
    ) => Promise<void>
    isSubmitting?: boolean
}