export interface Announcement {
    id: number
    title: string
    description?: string
    building_id?: number
    status: string
    published_at?: string
    created_at: string
    updated_at?: string
    created_by?: {
        id: number
        firstName: string
        lastName: string
    }
}

export interface CreateAnnouncementDTO {
    title: string
    description?: string
    created_at: string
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
    announcement: Announcement | null
    onUpdateAnnouncement: (data: {title: string; description:string}) => Promise<void>
    isSubmitting?: boolean
}