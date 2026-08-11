export interface Announcement {
    id: number
    title: string
    description?: string
    building_id?: number
    created_at: string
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