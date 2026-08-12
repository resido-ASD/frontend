import type { Announcement, CreateAnnouncementDTO } from '@/Domain/Entities/Announcement'
import type { IAnnouncementService } from '@/Domain/Services/Interface/IAnnouncementService'
import { AnnouncementStatus } from '@/Domain/Enums/AnnouncementEnums'

const MOCK_ANNOUNCEMENTS: Announcement[] = [
  {
    id: 1,
    title: 'Water shutoff for scheduled maintenance',
    description:
      'The water supply for the whole building will be shut off on Thursday from 10:00 AM to 2:00 PM for scheduled pipe maintenance. Please store enough water in advance.',
    status: AnnouncementStatus.PUBLISHED,
    published_at: '2026-08-10T08:30:00Z',
    created_at: '2026-08-10T08:00:00Z',
    updated_at: '2026-08-10T08:30:00Z',
    created_by: { id: 1, firstName: 'Sara', lastName: 'Ahmadi' },
  },
  {
    id: 2,
    title: 'Annual fire safety inspection',
    description:
      'The fire safety inspection team will visit all units on Monday between 9:00 AM and 1:00 PM. Please make sure someone is present or coordinate access with the management office in advance.',
    status: AnnouncementStatus.PUBLISHED,
    published_at: '2026-08-07T12:00:00Z',
    created_at: '2026-08-07T11:30:00Z',
    updated_at: '2026-08-07T12:00:00Z',
    created_by: { id: 1, firstName: 'Sara', lastName: 'Ahmadi' },
  },
  {
    id: 3,
    title: 'Parking lot repainting this weekend',
    description:
      'The underground parking lot lines will be repainted this weekend. Vehicles must be moved out by 8:00 AM Saturday and can return after 6:00 PM Sunday.',
    status: AnnouncementStatus.PUBLISHED,
    published_at: '2026-08-02T09:15:00Z',
    created_at: '2026-08-02T09:00:00Z',
    updated_at: '2026-08-02T09:15:00Z',
    created_by: { id: 1, firstName: 'Sara', lastName: 'Ahmadi' },
  },
]

const getPublishTimestamp = (announcement: Announcement): number =>
  new Date(announcement.published_at ?? announcement.created_at).getTime()

class AnnouncementService implements IAnnouncementService {
  private announcements: Announcement[] = []

  async list(): Promise<Announcement[]> {
    return [...this.announcements, ...MOCK_ANNOUNCEMENTS]
      .filter((announcement) => announcement.status === AnnouncementStatus.PUBLISHED)
      .sort((a, b) => getPublishTimestamp(b) - getPublishTimestamp(a))
  }

  async createAnnouncement(data: CreateAnnouncementDTO): Promise<Announcement> {
    const newAnnouncement: Announcement = {
      id: Date.now(),
      title: data.title,
      description: data.description,
      status: AnnouncementStatus.PUBLISHED,
      published_at: data.created_at,
      created_at: data.created_at,
      updated_at: data.created_at,
    }
    this.announcements.unshift(newAnnouncement)
    return newAnnouncement
  }
}

export const announcementService = new AnnouncementService()