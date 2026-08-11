import type {Announcement, CreateAnnouncementDTO} from '@/Domain/Entities/Announcement'

class AnnouncementService {
    private announcements: Announcement[] = []

    async getAnnouncements(): Promise<Announcement[]> {
        //TODO: connect to backend when API is ready
        return this.announcements
    }

    async createAnnouncement(data: CreateAnnouncementDTO): Promise<Announcement> {
        const newAnnouncement: Announcement = {
            id: Date.now(),
            title: data.title,
            description: data.description,
            created_at: data.created_at,
        }
        this.announcements.unshift(newAnnouncement)
        return newAnnouncement
    }
}

export const announcementService = new AnnouncementService()