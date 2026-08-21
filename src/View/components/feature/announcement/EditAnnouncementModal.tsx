import {useEffect, useState} from 'react'
import {createPortal} from 'react-dom'
import {Edit2, Loader2, Save, X} from 'lucide-react'

import type {EditAnnouncementModalProps} from '@/Domain/Types/AnnouncementTypes'

export const EditAnnouncementModal: React.FC<
    EditAnnouncementModalProps
> = ({
         isOpen,
         onClose,
         announcement,
         onUpdateAnnouncement,
         isSubmitting = false,
     }) => {
    const [title, setTitle] = useState('')
    const [content, setContent] = useState('')
    const [validationError, setValidationError] =
        useState<string | null>(null)

    useEffect(() => {
        if (!announcement) {
            return
        }

        setTitle(announcement.title)
        setContent(announcement.content)
        setValidationError(null)
    }, [announcement, isOpen])

    if (!isOpen || !announcement) {
        return null
    }

    const handleSubmit = async (
        event: React.FormEvent
    ) => {
        event.preventDefault()

        if (!title.trim()) {
            setValidationError('Title is required.')
            return
        }

        setValidationError(null)

        try {
            await onUpdateAnnouncement({
                title: title.trim(),
                content: content.trim(),
            })

            onClose()
        } catch {
            // Request error is handled by the parent/hook.
        }
    }

    const modalContent = (
        <div
            className="fixed inset-0 z-[99999] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md animate-in fade-in duration-200">
            <div
                className="w-full max-w-sm bg-white/50 backdrop-blur-xl rounded-3xl p-6 shadow-3d border border-white/60 relative">
                <button
                    type="button"
                    onClick={onClose}
                    disabled={isSubmitting}
                    className="absolute top-5 right-5 text-slate-400 hover:text-slate-600 transition-colors cursor-pointer disabled:opacity-50"
                >
                    <X size={20}/>
                </button>

                <div className="text-center mb-6">
                    <div
                        className="inline-flex items-center justify-center w-10 h-10 rounded-2xl bg-manager-content text-manager-main mb-2">
                        <Edit2 size={22}/>
                    </div>

                    <h2 className="text-xl font-bold text-slate-800">
                        Edit Announcement
                    </h2>

                    <p className="text-xs text-slate-500 mt-1">
                        Update announcement details below
                    </p>
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="space-y-4"
                >
                    <div className="space-y-1">
                        <label
                            htmlFor="edit-announcement-title"
                            className="block text-xs font-semibold text-slate-700"
                        >
                            Title{' '}
                            <span className="text-red-500">*</span>
                        </label>

                        <input
                            id="edit-announcement-title"
                            type="text"
                            value={title}
                            onChange={(event) => {
                                setTitle(event.target.value)

                                if (validationError) {
                                    setValidationError(null)
                                }
                            }}
                            placeholder="e.g., Elevator Maintenance"
                            className="w-full px-3.5 py-2.5 bg-white/70 border border-white/60 rounded-2xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-300 transition-all shadow-xs"
                            disabled={isSubmitting}
                        />

                        {validationError && (
                            <p className="text-[11px] text-red-500 font-medium pt-0.5">
                                {validationError}
                            </p>
                        )}
                    </div>

                    <div className="space-y-1">
                        <label
                            htmlFor="edit-announcement-content"
                            className="block text-xs font-semibold text-slate-700"
                        >
                            Description
                            <span className="text-[10px] font-normal text-slate-400 ml-1">
                (Optional)
              </span>
                        </label>

                        <textarea
                            id="edit-announcement-content"
                            rows={3}
                            value={content}
                            onChange={(event) =>
                                setContent(event.target.value)
                            }
                            placeholder="Write announcement details..."
                            className="w-full px-3.5 py-2.5 bg-white/70 border border-white/60 rounded-2xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-300 transition-all resize-none shadow-xs"
                            disabled={isSubmitting}
                        />
                    </div>

                    <div className="flex items-center gap-3 pt-3">
                        <button
                            type="button"
                            onClick={onClose}
                            disabled={isSubmitting}
                            className="flex-1 py-2.5 rounded-xl bg-red-700 hover:bg-red-800 active:bg-red-900 text-white font-semibold text-xs transition-all shadow-3d active:scale-[0.98] cursor-pointer disabled:opacity-50"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 active:scale-[0.98] text-white font-semibold text-xs transition-all shadow-3d cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isSubmitting ? (
                                <>
                                    <Loader2
                                        size={15}
                                        className="animate-spin"
                                    />
                                    <span>Saving...</span>
                                </>
                            ) : (
                                <>
                                    <Save size={15}/>
                                    <span>Save</span>
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )

    return createPortal(
        modalContent,
        document.body
    )
}