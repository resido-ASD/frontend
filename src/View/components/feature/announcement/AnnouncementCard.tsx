import {Calendar, ChevronRight, Edit2, Megaphone, Trash2, User} from 'lucide-react'
import type {AnnouncementCardProps} from '@/Domain/Types/AnnouncementTypes'
import {UserRole} from '@/Domain/Enums/UserRole'
import {AnnouncementStatus} from '@/Domain/Enums/AnnouncementEnums'

import {formatRequestDate} from '@/utils/formatters'

export const AnnouncementCard: React.FC<AnnouncementCardProps> = ({
                                                                      announcement,
                                                                      role,
                                                                      onClick,
                                                                      onEdit,
                                                                      onDelete,
                                                                  }) => {
    const formattedDate = formatRequestDate(
        announcement.published_at
    )

    const senderName = announcement.author_username

    const isManager =
        role === UserRole.MANAGER || role === 'manager'

    const isManagerAnnouncement =
        'status' in announcement

    const canEdit =
        isManager &&
        isManagerAnnouncement &&
        announcement.status !== AnnouncementStatus.ARCHIVED

    const canDelete =
        isManager && isManagerAnnouncement

    return (
        <div
            className="w-full bg-white/40 backdrop-blur-md rounded-2xl p-5 shadow-3d border border-white/50 hover:scale-[1.01] transition-all duration-200">
            <div className="flex items-start justify-between gap-2 mb-3">
                <div className="flex items-center gap-2">
                    <Megaphone
                        size={16}
                        className="text-slate-400 shrink-0"
                    />

                    <h3 className="text-base font-semibold text-slate-800 leading-tight">
                        {announcement.title}
                    </h3>
                </div>

                {isManagerAnnouncement && isManager && (
                    <div className="flex items-center gap-1.5 shrink-0">
                        <button
                            type="button"
                            title={
                                canEdit
                                    ? 'Edit Announcement'
                                    : 'Archived announcements cannot be edited'
                            }
                            disabled={!canEdit}
                            onClick={(event) => {
                                event.stopPropagation()

                                if (canEdit) {
                                    onEdit?.(announcement)
                                }
                            }}
                            className="p-1.5 rounded-lg text-slate-600 hover:bg-manager-content hover:text-manager-main transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                        >
                            <Edit2 size={15}/>
                        </button>

                        <button
                            type="button"
                            title="Delete Announcement"
                            disabled={!canDelete}
                            onClick={(event) => {
                                event.stopPropagation()

                                if (canDelete) {
                                    onDelete?.(announcement)
                                }
                            }}
                            className="p-1.5 rounded-lg text-slate-600 hover:bg-red-50 hover:text-red-600 transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                        >
                            <Trash2 size={15}/>
                        </button>
                    </div>
                )}
            </div>

            <button
                type="button"
                onClick={() => onClick?.(announcement)}
                className="flex items-center gap-1 text-sm font-medium text-resident-main hover:gap-1.5 transition-all mb-3 cursor-pointer"
            >
                <span>More info</span>
                <ChevronRight size={15}/>
            </button>

            <div className="flex items-center justify-between text-xs text-slate-500">
                <div className="flex items-center gap-1.5">
                    <Calendar
                        size={13}
                        className="text-slate-400"
                    />
                    <span>{formattedDate}</span>
                </div>

                {!isManager && senderName && (
                    <div className="flex items-center gap-1.5">
                        <User
                            size={13}
                            className="text-slate-400"
                        />
                        <span>{senderName}</span>
                    </div>
                )}
            </div>
        </div>
    )
}