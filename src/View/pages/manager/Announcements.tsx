import {CreateAnnouncementForm} from '@/View/components/feature/announcement/CreateAnnouncementForm'
import {useCreateAnnouncement} from '@/View/hooks/useCreateAnnouncement'
import {AnnouncementCard} from '@/View/components/feature/announcement/AnnouncementCard.tsx'
import type {Announcement} from '@/Domain/Entities/Announcement'
import {AnnouncementDetailsModal} from "@/View/components/feature/announcement/AnnouncementDetailsModal.tsx";
import {useAnnouncements} from '@/View/hooks/useAnnouncements.ts'
import {Loader2, Megaphone} from 'lucide-react'
import {useState} from "react";
import {UserRole} from "@/Domain/Enums/UserRole.ts";
import {DeleteAnnouncementModal} from "@/View/components/feature/announcement/DeleteAnnouncementModal.tsx";
import {EditAnnouncementModal} from "@/View/components/feature/announcement/EditAnnouncementModal.tsx";

export function Announcements() {
    const {submitAnnouncement, isSubmitting, error: createError} = useCreateAnnouncement()
    const {announcements, isLoading, error: fetchError, refetch} = useAnnouncements()
    const [selectedAnnouncement, setselectedAnnouncement] = useState<Announcement | null>(null)
    const [deletingAnnouncement, setDeletingAnnouncement] = useState<Announcement | null>(null)
    const [editingAnnouncement, setEditingAnnouncement] = useState<Announcement | null>(null)
    const [isDeleting, setIsDeleting] = useState(false)
    const [isUpdating, setIsUpdating] = useState(false)

    const handleCreateAnnouncement = async (data: { title: string; description: string }) => {
        try {
            await submitAnnouncement(data)
            await refetch()
        } catch (err) {
            console.error('Error publishing announcement:', err)
        }
    }

    const handleDeleteConfirm = async () => {
        if (!deletingAnnouncement) return

        setIsDeleting(true)
        try {
            //TODO: connect to backend api endpoint later
            console.log('Deleting announcement ID:', deletingAnnouncement.id)
            setDeletingAnnouncement(null)
        } catch (err) {
            console.error('Failed to delete announcement:', err)
        } finally {
            setIsDeleting(false)
        }
    }

    const handleUpdateAnnouncement = async (data: {title: string; description: string}) => {
        if (!editingAnnouncement) return

        setIsUpdating(true)
        try {
            //TODO: connect to backend api endpoint later
            console.log('Updating announcement ID:', editingAnnouncement.id, 'to', data)
            setEditingAnnouncement(null)
            void refetch()
        } catch (err) {
            console.error('Failed to update announcement:', err)
        } finally {
            setIsUpdating(false)
        }
    }

    return (
        <div className="flex flex-col gap-6 p-6 pb-20 md:p-8 md:pb-8 md:pl-48">
            <div className="mx-auto w-full max-w-6xl">
                <h1 className="mb-6 text-3xl font-bold text-slate-800">
                    Building Announcements
                </h1>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 items-start">
                    <aside className="lg:col-span-1">
                        <CreateAnnouncementForm
                            onSubmitAnnouncement={handleCreateAnnouncement}
                            isSubmitting={isSubmitting}
                        />

                        {(createError || fetchError) && (
                            <div
                                className="mt-4 p-3 bg-red-500/10 border border-red-500/20 rounded-xl text-xs text-red-600 font-medium">
                                {createError || fetchError}
                            </div>
                        )}
                    </aside>

                    {/* Announcements List Section */}
                    <main className="lg:col-span-2 space-y-4">
                        {isLoading ? (
                            <div
                                className="bg-white/40 backdrop-blur-md rounded-2xl md:rounded-3xl p-8 shadow-3d border border-white/50 flex items-center justify-center gap-2 text-slate-500 text-sm">
                                <Loader2 size={18} className="animate-spin"/>
                                <span>Loading announcements...</span>
                            </div>
                        ) : announcements.length === 0 ? (
                            <div
                                className="bg-white/40 backdrop-blur-md rounded-2xl md:rounded-3xl p-8 shadow-3d border border-white/50 text-center">
                                <Megaphone className="mx-auto text-slate-400 mb-3" size={36}/>
                                <p className="text-sm font-semibold text-slate-700">
                                    No announcements published yet.
                                </p>
                                <p className="text-xs text-slate-500 mt-1">
                                    Use the form to post your first building announcement.
                                </p>
                            </div>
                        ) : (
                            announcements.map((item) => (
                                <AnnouncementCard
                                    key={item.id}
                                    announcement={item as any}
                                    role={UserRole.MANAGER}
                                    onClick={setselectedAnnouncement}
                                    onDelete={(item) => setDeletingAnnouncement(item)}
                                    onEdit={(item) => setEditingAnnouncement(item)}
                                />
                            ))
                        )}
                    </main>
                </div>
            </div>
            {/* Announcement Detail Pop Up */}
            <AnnouncementDetailsModal
                isOpen={selectedAnnouncement !== null}
                onClose={() => setselectedAnnouncement(null)}
                announcement={selectedAnnouncement}
                role={UserRole.MANAGER}
            />
            {/* Announcement Delete Pop Up */}
            <DeleteAnnouncementModal
                isOpen={deletingAnnouncement !== null}
                onClose={() => setDeletingAnnouncement(null)}
                onConfirm={handleDeleteConfirm}
                isDeleting={isDeleting}
            />
            {/* Announcement Edit Pop Up */}
            <EditAnnouncementModal
                isOpen={editingAnnouncement !== null}
                onClose={() => setEditingAnnouncement(null)}
                announcement={editingAnnouncement}
                onUpdateAnnouncement={handleUpdateAnnouncement}
                isSubmitting={isUpdating}
            />
        </div>
    )
}