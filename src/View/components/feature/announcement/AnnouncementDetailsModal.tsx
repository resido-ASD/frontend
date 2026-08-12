import { createPortal } from 'react-dom'
import { X, Megaphone, Calendar, User, AlignLeft } from 'lucide-react'
import type { AnnouncementDetailsModalProps } from '@/Domain/Types/AnnouncementTypes'
import { formatRequestDate } from '@/utils/formatters'

export const AnnouncementDetailsModal: React.FC<AnnouncementDetailsModalProps> = ({
  isOpen,
  onClose,
  announcement,
  showSender = true,
}) => {
  if (!isOpen || !announcement) return null

  const formattedDate = formatRequestDate(announcement.published_at ?? announcement.created_at)
  const senderName = announcement.created_by
    ? `${announcement.created_by.firstName} ${announcement.created_by.lastName}`
    : null

  const modalContent = (
    <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md animate-in fade-in duration-200">
      <div className="w-full max-w-sm bg-white/50 backdrop-blur-xl rounded-3xl p-6 shadow-3d border border-white/60 relative">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-slate-600 transition-colors"
        >
          <X size={20} />
        </button>

        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-10 h-10 rounded-2xl bg-resident-content text-resident-main mb-2">
            <Megaphone size={22} />
          </div>
          <h2 className="text-xl font-bold text-slate-800">{announcement.title}</h2>

          <div className="flex items-center justify-center gap-1.5 text-xs text-slate-500 mt-2">
            <Calendar size={13} className="text-slate-400" />
            <span>{formattedDate}</span>
            {showSender && senderName && (
              <>
                <span>·</span>
                <User size={13} className="text-slate-400" />
                <span>{senderName}</span>
              </>
            )}
          </div>
        </div>

        <div className="space-y-4">
          <div className="p-3.5 rounded-2xl bg-white/60 border border-white/50 shadow-xs">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-1">
              <AlignLeft size={14} className="text-slate-500" />
              <span>Details</span>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed pl-6 whitespace-pre-wrap">
              {announcement.description || 'No additional description provided.'}
            </p>
          </div>
        </div>

        <div className="pt-6">
          <button
            type="button"
            onClick={onClose}
            className="w-full py-2.5 rounded-xl bg-slate-800 text-white font-semibold text-xs transition-all hover:bg-slate-700 active:scale-[0.98] shadow-3d"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )

  return createPortal(modalContent, document.body)
}