import type { AnnouncementStatus } from '@/Domain/Enums/AnnouncementEnums'

export interface Announcement {
    id: number
    building_id: number
    building_name: string
    author_username: string
    title: string
    content: string
    published_at: string
    updated_at: string
}

export interface ManagerAnnouncement extends Announcement {
    author_id: number
    status: AnnouncementStatus
    created_at: string
}

export interface ResidentAnnouncement extends Announcement {
    is_read: boolean
    read_at: string | null
}

export interface CreateAnnouncementInput {
    building_id: number
    title: string
    content: string
}

export interface UpdateAnnouncementInput {
    title?: string
    content?: string
}
