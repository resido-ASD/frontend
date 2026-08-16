import { createPortal } from 'react-dom'
import { X, AlertTriangle, Loader2 } from 'lucide-react'

interface DeleteAnnouncementModalProps {
    isOpen: boolean
    onClose: () => void
    onConfirm: () => void
    isDeleting?: boolean
}

export const DeleteAnnouncementModal: React.FC<DeleteAnnouncementModalProps> = ({
                                                                                    isOpen,
                                                                                    onClose,
                                                                                    onConfirm,
                                                                                    isDeleting = false,
                                                                                }) => {
    if (!isOpen) return null

    const modalContent = (
        <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md animate-in fade-in duration-200">
            <div className="w-full max-w-sm bg-white/50 backdrop-blur-xl rounded-3xl p-6 shadow-3d border border-white/60 relative">
                {/* Close Button */}
                <button
                    type="button"
                    onClick={onClose}
                    disabled={isDeleting}
                    className="absolute top-5 right-5 text-slate-400 hover:text-slate-600 transition-colors cursor-pointer disabled:opacity-50"
                >
                    <X size={20} />
                </button>

                {/* Modal Header */}
                <div className="text-center mb-6">
                    <div className="inline-flex items-center justify-center w-10 h-10 rounded-2xl bg-red-500/10 text-red-700 mb-2">
                        <AlertTriangle size={22} />
                    </div>
                    <h2 className="text-xl font-bold text-slate-800">Delete Announcement</h2>
                    <p className="text-xs text-slate-500 mt-1">
                        Are you sure you want to delete this announcement?
                    </p>
                </div>

                {/* Warning Details Box */}
                <div className="p-3.5 rounded-2xl bg-white/60 border border-white/50 shadow-xs mb-6">
                    <p className="text-xs text-slate-600 font-medium text-center leading-relaxed">
                        This action cannot be undone.
                    </p>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-3">
                    {/* Cancel Button (Dark Style like Close button) */}
                    <button
                        type="button"
                        onClick={onClose}
                        disabled={isDeleting}
                        className="flex-1 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 active:scale-[0.98] text-white text-xs font-semibold shadow-3d transition-all cursor-pointer disabled:opacity-50"
                    >
                        Cancel
                    </button>

                    {/* Dark Red Delete Button */}
                    <button
                        type="button"
                        onClick={onConfirm}
                        disabled={isDeleting}
                        className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-red-700 hover:bg-red-800 active:bg-red-900 text-white font-semibold text-xs transition-all shadow-3d active:scale-[0.98] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {isDeleting ? (
                            <>
                                <Loader2 size={15} className="animate-spin" />
                                <span>Deleting...</span>
                            </>
                        ) : (
                            <span>Delete</span>
                        )}
                    </button>
                </div>
            </div>
        </div>
    )

    return createPortal(modalContent, document.body)
}