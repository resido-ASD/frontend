export const AnnouncementStatus = {
  PUBLISHED: 'published',
  ARCHIVED: 'archived',
} as const

export type AnnouncementStatusValue = (typeof AnnouncementStatus)[keyof typeof AnnouncementStatus]