import type { Announcement } from '@/Domain/Entities/Announcement'
import type { IAnnouncementService } from '@/Domain/Services/Interface/IAnnouncementService'

export class GetAnnouncementsUseCase {
  constructor(private readonly announcementService: IAnnouncementService) {}

  execute(): Promise<Announcement[]> {
    return this.announcementService.list()
  }
}