import type {
    ManagerAnnouncement,
    UpdateAnnouncementInput,
} from '@/Domain/Entities/Announcement'

import type {IAnnouncementService} from '@/Domain/Services/Interface/IAnnouncementService'

export class UpdateAnnouncementUseCase {
    constructor(
        private readonly announcementService: IAnnouncementService
    ) {
    }

    execute(
        announcementId: number,
        data: UpdateAnnouncementInput
    ): Promise<ManagerAnnouncement> {
        return this.announcementService.updateAnnouncement(
            announcementId,
            data
        )
    }
}