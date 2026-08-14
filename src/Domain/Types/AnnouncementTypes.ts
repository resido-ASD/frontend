import type { Announcement } from '@/Domain/Entities/Announcement'

export interface AnnouncementCardProps {
  announcement: Announcement
  showSender?: boolean
  onClick?: (announcement: Announcement) => void
}

export interface AnnouncementDetailsModalProps {
  isOpen: boolean
  onClose: () => void
  announcement: Announcement | null
  showSender?: boolean
}