import type { Announcement, CreateAnnouncementDTO } from '@/Domain/Entities/Announcement'

export interface IAnnouncementService {
  list(): Promise<Announcement[]>
  createAnnouncement(data: CreateAnnouncementDTO): Promise<Announcement>
}