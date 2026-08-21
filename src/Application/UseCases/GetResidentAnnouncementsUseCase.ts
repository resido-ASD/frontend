import type {ResidentAnnouncement} from '@/Domain/Entities/Announcement'
import type {IAnnouncementService} from '@/Domain/Services/Interface/IAnnouncementService'

export class GetResidentAnnouncementsUseCase {
    constructor(
        private readonly announcementService: IAnnouncementService
    ) {
    }

    execute(): Promise<ResidentAnnouncement[]> {
        return this.announcementService.listFeed()
    }
}