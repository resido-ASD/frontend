import type {IAnnouncementService} from '@/Domain/Services/Interface/IAnnouncementService'

export class DeleteAnnouncementUseCase {
    constructor(
        private readonly announcementService: IAnnouncementService
    ) {
    }

    execute(
        announcementId: number
    ): Promise<void> {
        return this.announcementService.deleteAnnouncement(
            announcementId
        )
    }
}