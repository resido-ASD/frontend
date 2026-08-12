import React from 'react'
import { Calendar, Megaphone, User } from 'lucide-react'
import type { AnnouncementCardProps } from '@/Domain/Types/AnnouncementTypes'
import { formatRequestDate } from '@/utils/formatters'

export const AnnouncementCard: React.FC<AnnouncementCardProps> = ({
  announcement,
  showSender = true,
  onClick,
}) => {
  const formattedDate = formatRequestDate(announcement.published_at ?? announcement.created_at)
  const senderName = announcement.created_by
    ? `${announcement.created_by.firstName} ${announcement.created_by.lastName}`
    : null

  return (
    <button
      type="button"
      onClick={() => onClick?.(announcement)}
      className="w-full text-left bg-white/40 backdrop-blur-md rounded-2xl p-5 shadow-3d border border-white/50 hover:scale-[1.01] transition-all duration-200"
    >
      <div className="flex items-center gap-2 mb-2">
        <Megaphone size={16} className="text-slate-400 shrink-0" />
        <h3 className="text-base font-semibold text-slate-800 leading-tight">
          {announcement.title}
        </h3>
      </div>

      {announcement.description && (
        <p
          className="text-sm text-slate-600 leading-relaxed mb-3"
          style={{
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {announcement.description}
        </p>
      )}

      <div className="flex items-center justify-between text-xs text-slate-500">
        <div className="flex items-center gap-1.5">
          <Calendar size={13} className="text-slate-400" />
          <span>{formattedDate}</span>
        </div>

        {showSender && senderName && (
          <div className="flex items-center gap-1.5">
            <User size={13} className="text-slate-400" />
            <span>{senderName}</span>
          </div>
        )}
      </div>
    </button>
  )
}