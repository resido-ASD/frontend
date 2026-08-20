export const AnnouncementStatus = {
  PUBLISHED: 'published',
  ARCHIVED: 'archived',
} as const

export type AnnouncementEnums = (typeof AnnouncementStatus)[keyof typeof AnnouncementStatus]