import type {AnnouncementStatusValue} from '@/Domain/Enums/AnnouncementEnums'

export interface ApiManagerAnnouncement {
    id: number
    building_id: number
    building_name: string
    author_id: number
    author_username: string
    title: string
    content: string
    status: AnnouncementStatusValue
    published_at: string
    created_at: string
    updated_at: string
}

export interface ApiResidentAnnouncement {
    id: number
    building_id: number
    building_name: string
    author_username: string
    title: string
    content: string
    published_at: string
    updated_at: string
}

export interface ApiCreateAnnouncementRequest {
    building_id: number
    title: string
    content: string
}

export interface ApiUpdateAnnouncementRequest {
    title?: string
    content?: string
}