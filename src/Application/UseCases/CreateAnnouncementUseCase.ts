import type {
    CreateAnnouncementInput,
    ManagerAnnouncement,
} from '@/Domain/Entities/Announcement'

import type {IAnnouncementService} from '@/Domain/Services/Interface/IAnnouncementService'

export class CreateAnnouncementUseCase {
    constructor(
        private readonly announcementService: IAnnouncementService
    ) {
    }

    async execute(
        data: CreateAnnouncementInput
    ): Promise<ManagerAnnouncement> {
        return this.announcementService.createAnnouncement(data)
    }
}