import type {
    CreateAnnouncementInput,
    ManagerAnnouncement,
    ResidentAnnouncement,
    UpdateAnnouncementInput,
} from '@/Domain/Entities/Announcement'

export interface IAnnouncementService {
    listManaged(): Promise<ManagerAnnouncement[]>

    getManaged(
        announcementId: number
    ): Promise<ManagerAnnouncement>

    createAnnouncement(
        data: CreateAnnouncementInput
    ): Promise<ManagerAnnouncement>

    updateAnnouncement(
        announcementId: number,
        data: UpdateAnnouncementInput
    ): Promise<ManagerAnnouncement>

    deleteAnnouncement(
        announcementId: number
    ): Promise<void>

    listFeed(): Promise<ResidentAnnouncement[]>

    getFeedItem(
        announcementId: number
    ): Promise<ResidentAnnouncement>
}