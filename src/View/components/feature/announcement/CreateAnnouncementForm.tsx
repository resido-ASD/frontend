import {useState} from 'react'
import {Send, Megaphone, Loader2} from 'lucide-react'
import {RoleConfig, UserRole} from '@/Domain/Enums/UserRole'

interface CreateAnnouncementFormProps {
    onSubmitAnnouncement: (data: { title: string; content: string }) => Promise<void>
    isSubmitting?: boolean
}

export const CreateAnnouncementForm: React.FC<CreateAnnouncementFormProps> = ({
                                                                                  onSubmitAnnouncement,
                                                                                  isSubmitting = false,
                                                                              }) => {
    const [title, setTitle] = useState('')
    const [content, setContent] = useState('')
    const [validationError, setValidationError] = useState<string | null>(null)

    const managerConfig = RoleConfig[UserRole.MANAGER]

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        if (!title.trim()) {
            setValidationError('Title is required.')
            return
        }

        if (!content.trim()) {
            setValidationError('Description is required.')
            return
        }

        setValidationError(null)

        try {
            await onSubmitAnnouncement({
                title: title.trim(),
                content: content.trim(),
            })
            setTitle('')
            setContent('')
        } catch {

        }
    }

    return (
        <div
            className="bg-white/40 backdrop-blur-md rounded-2xl p-5 shadow-sm border border-slate-100 w-full transition-all">
            <div className="flex items-center gap-2.5 mb-4 pb-3 border-b border-slate-100">
                <div
                    className={`p-2 rounded-xl flex-shrink-0 ${managerConfig.contentColor} ${managerConfig.textColor}`}>
                    <Megaphone size={18}/>
                </div>
                <div>
                    <h2 className="text-base font-bold text-slate-800">New Announcement</h2>
                    <p className="text-[11px] text-slate-500">Publish news to building residents</p>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3.5">
                {/* Title */}
                <div className="space-y-1">
                    <label htmlFor="announcement-title" className="block text-xs font-semibold text-slate-700">
                        Title <span className="text-red-500">*</span>
                    </label>
                    <input
                        id="announcement-title"
                        type="text"
                        value={title}
                        onChange={(e) => {
                            setTitle(e.target.value)
                            if (validationError) setValidationError(null)
                        }}
                        placeholder="e.g., Elevator Maintenance"
                        className="w-full px-3 py-2 bg-slate-50/50 border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-300 transition-all"
                        disabled={isSubmitting}
                    />
                    {validationError && (
                        <p className="text-[11px] text-red-500 font-medium pt-0.5">{validationError}</p>
                    )}
                </div>

                {/* Description */}
                <div className="space-y-1">
                    <label htmlFor="announcement-desc" className="block text-xs font-semibold text-slate-700">
                        Description <span className="text-red-500">*</span>
                    </label>
                    <textarea
                        id="announcement-desc"
                        rows={3}
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        placeholder="Write announcement details..."
                        className="w-full px-3 py-2 bg-slate-50/50 border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-300 transition-all resize-none"
                        disabled={isSubmitting}
                    />
                </div>

                <div className="flex justify-end pt-1">
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className={`flex items-center justify-center gap-1.5 px-4 py-2 ${managerConfig.mainColor} text-white text-xs font-semibold rounded-xl shadow-md transition-all hover:scale-[1.01] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer`}
                    >
                        {isSubmitting ? (
                            <>
                                <Loader2 size={14} className="animate-spin"/>
                                <span>Publishing...</span>
                            </>
                        ) : (
                            <>
                                <Send size={14}/>
                                <span>Publish</span>
                            </>
                        )}
                    </button>
                </div>
            </form>
        </div>
    )
}