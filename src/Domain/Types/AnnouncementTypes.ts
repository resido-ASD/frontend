import type { Announcement } from '@/Domain/Entities/Announcement'
import {UserRole} from "@/Domain/Enums/UserRole.ts";

export interface AnnouncementCardProps {
  announcement: Announcement
  role?: UserRole | string
  showSender?: boolean
  onClick?: (announcement: Announcement) => void
  onEdit?: (announcement: Announcement) => void
  onDelete?: (announcement: Announcement) => void
}

export interface AnnouncementDetailsModalProps {
  isOpen: boolean
  onClose: () => void
  announcement: Announcement | null
  showSender?: boolean
}