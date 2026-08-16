import {Calendar, ChevronRight, Megaphone, User, Edit2, Trash2} from 'lucide-react'
import type {AnnouncementCardProps} from '@/Domain/Types/AnnouncementTypes'
import {formatRequestDate} from '@/utils/formatters'
import {RoleConfig, UserRole} from "@/Domain/Enums/UserRole.ts";

export const AnnouncementCard: React.FC<AnnouncementCardProps> = ({
                                                                      announcement,
                                                                      role,
                                                                      showSender = true,
                                                                      onClick,
                                                                      onEdit,
                                                                      onDelete,
                                                                  }) => {
    const formattedDate = formatRequestDate(announcement.published_at ?? announcement.created_at)
    const senderName = announcement.created_by
        ? `${announcement.created_by.firstName} ${announcement.created_by.lastName}`
        : null

    // check role
    const isManager = role === UserRole.MANAGER || role === 'manager'
    const managerConfig = RoleConfig[UserRole.MANAGER]

    return (
        <div className="w-full bg-white/40 backdrop-blur-md rounded-2xl p-5 shadow-3d border border-white/50 hover:scale-[1.01] transition-all duration-200">
            {/* Header: Title & Action Buttons for Manager */}
            <div className="flex items-start justify-between gap-2 mb-3">
                <div className="flex items-center gap-2">
                    <Megaphone size={16} className="text-slate-400 shrink-0" />
                    <h3 className="text-base font-semibold text-slate-800 leading-tight">
                        {announcement.title}
                    </h3>
                </div>

                {/* Edit & Delete buttons (Visible only for Manager) */}
                {isManager && (
                    <div className="flex items-center gap-1.5 shrink-0">
                        <button
                            type="button"
                            title="Edit Announcement"
                            onClick={(e) => {
                                e.stopPropagation()
                                onEdit?.(announcement)
                            }}
                            className={`p-1.5 rounded-lg text-slate-600 hover:${managerConfig.contentColor} hover:${managerConfig.textColor} transition-all cursor-pointer`}
                        >
                            <Edit2 size={15} />
                        </button>

                        <button
                            type="button"
                            title="Delete Announcement"
                            onClick={(e) => {
                                e.stopPropagation()
                                onDelete?.(announcement)
                            }}
                            className="p-1.5 rounded-lg text-slate-600 hover:bg-red-50 hover:text-red-600 transition-all cursor-pointer"
                        >
                            <Trash2 size={15} />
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
                <ChevronRight size={15} />
            </button>

            <div className="flex items-center justify-between text-xs text-slate-500">
                <div className="flex items-center gap-1.5">
                    <Calendar size={13} className="text-slate-400" />
                    <span>{formattedDate}</span>
                </div>

                {/* Display sender only if not hidden and available */}
                {showSender && senderName && (
                    <div className="flex items-center gap-1.5">
                        <User size={13} className="text-slate-400" />
                        <span>{senderName}</span>
                    </div>
                )}
            </div>
        </div>
    )
}