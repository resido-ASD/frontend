import {useState} from 'react'
import {Loader2, Megaphone} from 'lucide-react'
import type {
    ManagerAnnouncement,
    UpdateAnnouncementInput,
} from '@/Domain/Entities/Announcement'
import {UserRole} from '@/Domain/Enums/UserRole'
import {CreateAnnouncementForm} from '@/View/components/feature/announcement/CreateAnnouncementForm'
import {AnnouncementCard} from '@/View/components/feature/announcement/AnnouncementCard'
import {AnnouncementDetailsModal} from '@/View/components/feature/announcement/AnnouncementDetailsModal'
import {DeleteAnnouncementModal} from '@/View/components/feature/announcement/DeleteAnnouncementModal'
import {EditAnnouncementModal} from '@/View/components/feature/announcement/EditAnnouncementModal'
import {useAnnouncements} from '@/View/hooks/useAnnouncements'
import {useCreateAnnouncement} from '@/View/hooks/useCreateAnnouncement'
import {useDeleteAnnouncement} from '@/View/hooks/useDeleteAnnouncement'
import {useUpdateAnnouncement} from '@/View/hooks/useUpdateAnnouncement'

export function Announcements() {
    const {
        announcements,
        isLoading,
        error: fetchError,
        refetch,
    } = useAnnouncements()

    const {
        submitAnnouncement,
        isSubmitting,
        error: createError,
    } = useCreateAnnouncement()

    const {
        deleteAnnouncement,
        isDeleting,
        error: deleteError,
    } = useDeleteAnnouncement()

    const {
        updateAnnouncement,
        isUpdating,
        error: updateError,
    } = useUpdateAnnouncement()

    const [
        selectedAnnouncement,
        setSelectedAnnouncement,
    ] = useState<ManagerAnnouncement | null>(null)

    const [
        deletingAnnouncement,
        setDeletingAnnouncement,
    ] = useState<ManagerAnnouncement | null>(null)

    const [
        editingAnnouncement,
        setEditingAnnouncement,
    ] = useState<ManagerAnnouncement | null>(null)

    const handleCreateAnnouncement = async (data: {
        title: string
        content: string
    }) => {
        await submitAnnouncement(data)
        await refetch()
    }

    const handleDeleteConfirm = async () => {
        if (!deletingAnnouncement) {
            return
        }

        await deleteAnnouncement(
            deletingAnnouncement.id
        )

        setDeletingAnnouncement(null)

        if (
            selectedAnnouncement?.id ===
            deletingAnnouncement.id
        ) {
            setSelectedAnnouncement(null)
        }

        await refetch()
    }

    const handleUpdateAnnouncement = async (
        data: UpdateAnnouncementInput
    ) => {
        if (!editingAnnouncement) {
            return
        }

        const updatedAnnouncement =
            await updateAnnouncement(
                editingAnnouncement.id,
                data
            )

        setEditingAnnouncement(null)

        if (
            selectedAnnouncement?.id ===
            updatedAnnouncement.id
        ) {
            setSelectedAnnouncement(
                updatedAnnouncement
            )
        }

        await refetch()
    }

    const pageError =
        createError ||
        fetchError ||
        deleteError ||
        updateError

    return (
        <div className="flex flex-col gap-6 p-6 pb-20 md:p-8 md:pb-8 md:pl-48">
            <div className="mx-auto w-full max-w-6xl">
                <h1 className="mb-6 text-3xl font-bold text-slate-800">
                    Building Announcements
                </h1>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 items-start">
                    <aside className="lg:col-span-1">
                        <CreateAnnouncementForm
                            onSubmitAnnouncement={
                                handleCreateAnnouncement
                            }
                            isSubmitting={isSubmitting}
                        />

                        {pageError && (
                            <div
                                className="mt-4 p-3 bg-red-500/10 border border-red-500/20 rounded-xl text-xs text-red-600 font-medium">
                                {pageError}
                            </div>
                        )}
                    </aside>

                    <main className="lg:col-span-2 space-y-4">
                        {isLoading ? (
                            <div
                                className="bg-white/40 backdrop-blur-md rounded-2xl md:rounded-3xl p-8 shadow-3d border border-white/50 flex items-center justify-center gap-2 text-slate-500 text-sm">
                                <Loader2
                                    size={18}
                                    className="animate-spin"
                                />

                                <span>
                  Loading announcements...
                </span>
                            </div>
                        ) : announcements.length === 0 ? (
                            <div
                                className="bg-white/40 backdrop-blur-md rounded-2xl md:rounded-3xl p-8 shadow-3d border border-white/50 text-center">
                                <Megaphone
                                    className="mx-auto text-slate-400 mb-3"
                                    size={36}
                                />

                                <p className="text-sm font-semibold text-slate-700">
                                    No announcements published yet.
                                </p>

                                <p className="text-xs text-slate-500 mt-1">
                                    Use the form to post your
                                    first building announcement.
                                </p>
                            </div>
                        ) : (
                            announcements.map((item) => (
                                <AnnouncementCard
                                    key={item.id}
                                    announcement={item}
                                    role={UserRole.MANAGER}
                                    onClick={() => {
                                        setSelectedAnnouncement(item)
                                    }}
                                    onDelete={
                                        setDeletingAnnouncement
                                    }
                                    onEdit={
                                        setEditingAnnouncement
                                    }
                                />
                            ))
                        )}
                    </main>
                </div>
            </div>

            <AnnouncementDetailsModal
                isOpen={
                    selectedAnnouncement !== null
                }
                onClose={() =>
                    setSelectedAnnouncement(null)
                }
                announcement={selectedAnnouncement}
                role={UserRole.MANAGER}
            />

            <DeleteAnnouncementModal
                isOpen={
                    deletingAnnouncement !== null
                }
                onClose={() =>
                    setDeletingAnnouncement(null)
                }
                onConfirm={handleDeleteConfirm}
                isDeleting={isDeleting}
            />

            <EditAnnouncementModal
                isOpen={
                    editingAnnouncement !== null
                }
                onClose={() =>
                    setEditingAnnouncement(null)
                }
                announcement={editingAnnouncement}
                onUpdateAnnouncement={
                    handleUpdateAnnouncement
                }
                isSubmitting={isUpdating}
            />
        </div>
    )
}