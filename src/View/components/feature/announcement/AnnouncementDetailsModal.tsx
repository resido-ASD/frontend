import {createPortal} from 'react-dom'
import {AlignLeft, Calendar, Megaphone, User, X} from 'lucide-react'

import type {AnnouncementDetailsModalProps} from '@/Domain/Types/AnnouncementTypes'
import {UserRole} from '@/Domain/Enums/UserRole'

import {formatRequestDate} from '@/utils/formatters'

export const AnnouncementDetailsModal: React.FC<
    AnnouncementDetailsModalProps
> = ({
         isOpen,
         onClose,
         announcement,
         role,
     }) => {
    if (!isOpen || !announcement) {
        return null
    }

    const formattedDate = formatRequestDate(
        announcement.published_at
    )

    const senderName = announcement.author_username

    const isManager =
        role === UserRole.MANAGER || role === 'manager'

    const modalContent = (
        <div
            className="fixed inset-0 z-[99999] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md animate-in fade-in duration-200">
            <div
                className="w-full max-w-sm bg-white/95 backdrop-blur-xl rounded-3xl p-6 shadow-3d border border-white/70 relative">
                <button
                    type="button"
                    onClick={onClose}
                    className="absolute top-5 right-5 text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
                >
                    <X size={20}/>
                </button>

                <div className="text-center mb-6">
                    <div
                        className={`inline-flex items-center justify-center w-10 h-10 rounded-2xl mb-2 ${
                            isManager
                                ? 'bg-manager-content text-manager-main'
                                : 'bg-resident-content text-resident-main'
                        }`}
                    >
                        <Megaphone size={22}/>
                    </div>

                    <h2 className="text-xl font-bold text-slate-800">
                        {announcement.title}
                    </h2>

                    <div className="flex items-center justify-center gap-1.5 text-xs text-slate-500 mt-2">
                        <Calendar
                            size={13}
                            className="text-slate-400"
                        />

                        <span>{formattedDate}</span>

                        {!isManager && senderName && (
                            <>
                                <span>·</span>

                                <User
                                    size={13}
                                    className="text-slate-400"
                                />

                                <span>{senderName}</span>
                            </>
                        )}
                    </div>
                </div>

                <div className="space-y-4">
                    <div className="p-3.5 rounded-2xl bg-white/90 border border-white/70 shadow-xs">
                        <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-1">
                            <AlignLeft
                                size={14}
                                className="text-slate-500"
                            />
                            <span>Details</span>
                        </div>

                        <p className="text-sm text-slate-700 leading-relaxed pl-6 whitespace-pre-wrap">
                            {announcement.content ||
                                'No additional description provided.'}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )

    return createPortal(
        modalContent,
        document.body
    )
}