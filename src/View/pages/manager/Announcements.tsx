import {useState} from 'react'
import {CreateAnnouncementForm} from '@/View/components/feature/announcement/CreateAnnouncementForm'
import {useCreateAnnouncement} from '@/View/hooks/useCreateAnnouncement'
import type {Announcement} from '@/Domain/Entities/Announcement'

export function Announcements() {
    const {submitAnnouncement, isSubmitting, error} = useCreateAnnouncement()
    const [announcements, setAnnouncements] = useState<Announcement[]>([])

    const handleCreateAnnouncement = async (data: { title: string; description: string }) => {
        try {
            const created = await submitAnnouncement(data)
            setAnnouncements((prev) => [created, ...prev])
        } catch (err) {
            console.error('Error publishing announcement:', err)
        }
    }

    return (
        <div className="flex flex-col gap-6 p-6 pb-20 md:p-8 md:pb-8 md:pl-48">
            <div className="mx-auto w-full max-w-6xl">
                {/* Header */}
                <div className="mb-6 flex items-center justify-between">
                    <h1 className="text-2xl md:text-3xl font-bold text-slate-800 tracking-tight">
                        Building Announcements
                    </h1>
                </div>

                {/* Main Grid Layout */}
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 items-start">
                    {/* Form Section */}
                    <aside className="lg:col-span-1">
                        <CreateAnnouncementForm
                            onSubmitAnnouncement={handleCreateAnnouncement}
                            isSubmitting={isSubmitting}
                        />

                        {/* Display Error Message */}
                        {error && (
                            <div
                                className="mt-4 p-3 bg-red-500/10 border border-red-500/20 rounded-xl text-xs text-red-600 font-medium">
                                {error}
                            </div>
                        )}
                    </aside>

                    {/* Announcements List Section */}
                    <main className="lg:col-span-2 space-y-4">
                        {/* Todo: add announcements list component */}
                    </main>
                </div>
            </div>
        </div>
    )
}