import type {ManagerAnnouncement} from '@/Domain/Entities/Announcement'
import type {IAnnouncementService} from '@/Domain/Services/Interface/IAnnouncementService'

export class GetAnnouncementsUseCase {
    constructor(
        private readonly announcementService: IAnnouncementService
    ) {
    }

    execute(): Promise<ManagerAnnouncement[]> {
        return this.announcementService.listManaged()
    }
}