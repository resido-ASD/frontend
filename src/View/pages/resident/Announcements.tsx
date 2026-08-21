import {useState} from 'react'
import {Megaphone} from 'lucide-react'

import type {ResidentAnnouncement} from '@/Domain/Entities/Announcement'
import {UserRole} from '@/Domain/Enums/UserRole'

import {useResidentAnnouncements} from '@/View/hooks/useResidentAnnouncements'

import {AnnouncementCard} from '@/View/components/feature/announcement/AnnouncementCard'
import {AnnouncementDetailsModal} from '@/View/components/feature/announcement/AnnouncementDetailsModal'

export function ResidentAnnouncements() {
    const {
        announcements,
        isLoading,
        error,
        refetch,
    } = useResidentAnnouncements()

    const [
        selectedAnnouncement,
        setSelectedAnnouncement,
    ] = useState<ResidentAnnouncement | null>(null)

    return (
        <div className="px-4 md:px-6 pb-28 md:pb-6 md:ml-24 pt-2 md:py-8">
            <div className="max-w-5xl mx-auto">
                <div className="flex items-center justify-between mb-6">
                    <h1 className="text-3xl font-bold text-slate-800">
                        Announcements
                    </h1>

                    {!isLoading && !error && (
                        <span className="text-sm text-slate-500">
              {announcements.length} items
            </span>
                    )}
                </div>

                {isLoading && (
                    <div className="flex flex-col gap-4">
                        {[1, 2, 3].map((item) => (
                            <div
                                key={item}
                                className="h-24 animate-pulse rounded-2xl border border-white/50 bg-white/40"
                            />
                        ))}
                    </div>
                )}

                {!isLoading && error && (
                    <div className="rounded-2xl border border-red-200 bg-red-50 p-5 text-center">
                        <p className="mb-3 text-sm text-red-700">
                            {error}
                        </p>

                        <button
                            type="button"
                            onClick={() => void refetch()}
                            className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-700"
                        >
                            Try again
                        </button>
                    </div>
                )}

                {!isLoading &&
                    !error &&
                    announcements.length === 0 && (
                        <div className="rounded-2xl border border-dashed border-slate-300 bg-white/40 p-8 text-center">
                            <Megaphone
                                size={22}
                                className="mx-auto mb-2 text-slate-400"
                            />

                            <p className="text-sm font-medium text-slate-600">
                                No announcements have been published yet.
                            </p>
                        </div>
                    )}

                {!isLoading &&
                    !error &&
                    announcements.length > 0 && (
                        <div className="flex flex-col gap-3">
                            {announcements.map((announcement) => (
                                <AnnouncementCard
                                    key={announcement.id}
                                    announcement={announcement}
                                    role={UserRole.RESIDENT}
                                    onClick={() => {
                                        setSelectedAnnouncement(
                                            announcement
                                        )
                                    }}
                                />
                            ))}
                        </div>
                    )}
            </div>

            <AnnouncementDetailsModal
                isOpen={
                    selectedAnnouncement !== null
                }
                onClose={() =>
                    setSelectedAnnouncement(null)
                }
                announcement={selectedAnnouncement}
                role={UserRole.RESIDENT}
            />
        </div>
    )
}