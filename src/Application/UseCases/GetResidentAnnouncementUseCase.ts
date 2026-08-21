import type {ResidentAnnouncement} from '@/Domain/Entities/Announcement'
import type {IAnnouncementService} from '@/Domain/Services/Interface/IAnnouncementService'

export class GetResidentAnnouncementUseCase {
    constructor(
        private readonly announcementService: IAnnouncementService
    ) {
    }

    execute(
        announcementId: number
    ): Promise<ResidentAnnouncement> {
        return this.announcementService.getFeedItem(
            announcementId
        )
    }
}