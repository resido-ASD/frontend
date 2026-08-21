import type {ManagerAnnouncement} from '@/Domain/Entities/Announcement'
import type {IAnnouncementService} from '@/Domain/Services/Interface/IAnnouncementService'

export class GetAnnouncementUseCase {
    constructor(
        private readonly announcementService: IAnnouncementService
    ) {
    }

    execute(
        announcementId: number
    ): Promise<ManagerAnnouncement> {
        return this.announcementService.getManaged(announcementId)
    }
}