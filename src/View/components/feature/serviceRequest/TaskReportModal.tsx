import {useState, useEffect} from 'react'
import {createPortal} from 'react-dom'
import {X, FileText} from 'lucide-react'

interface TaskReportModalProps {
    isOpen: boolean
    isSubmitting?: boolean
    initialData?: { finalCost?: number; description?: string }
    onClose: () => void
    onSubmit: (reportData: { finalCost: number; description?: string }) => Promise<void>
}

export const TaskReportModal: React.FC<TaskReportModalProps> = ({
                                                                    isOpen,
                                                                    isSubmitting = false,
                                                                    initialData,
                                                                    onClose,
                                                                    onSubmit,
                                                                }) => {
    const [finalCost, setFinalCost] = useState<string>('')
    const [description, setDescription] = useState<string>('')
    const [error, setError] = useState<string | null>(null)

    // Sync initial data if editing an existing report
    useEffect(() => {
        if (isOpen) {
            setFinalCost(initialData?.finalCost ? String(initialData.finalCost) : '')
            setDescription(initialData?.description || '')
            setError(null)
        }
    }, [isOpen, initialData])

    if (!isOpen) return null

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setError(null)

        const costNumber = Number(finalCost)
        if (!finalCost || isNaN(costNumber) || costNumber < 0) {
            setError('Please enter a valid final cost.')
            return
        }

        try {
            await onSubmit({
                finalCost: costNumber,
                description: description.trim() || undefined,
            })
            onClose()
        } catch (err: any) {
            setError(err?.message || 'Failed to submit the report.')
        }
    }

    const modalContent = (
        <div
            className="fixed inset-0 z-[99999] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md animate-in fade-in duration-200">
            <div
                className="w-full max-w-sm bg-white/50 backdrop-blur-xl rounded-3xl p-6 shadow-3d border border-white/60 relative">
                {/* Close Button */}
                <button
                    type="button"
                    onClick={onClose}
                    disabled={isSubmitting}
                    className="absolute top-5 right-5 text-slate-400 hover:text-slate-600 transition-colors disabled:opacity-50"
                >
                    <X size={20}/>
                </button>

                {/* Modal Header */}
                <div className="text-center mb-6">
                    <div
                        className="inline-flex items-center justify-center w-10 h-10 rounded-2xl bg-worker-main/10 text-worker-main mb-2">
                        <FileText size={20}/>
                    </div>
                    <h2 className="text-xl font-bold text-slate-800">
                        {initialData?.finalCost ? 'Edit Task Report' : 'Submit Task Report'}
                    </h2>
                    <p className="text-xs text-slate-500 mt-1">
                        Enter completion details for manager review
                    </p>
                </div>

                {error && (
                    <div
                        className="mb-4 p-3 rounded-xl bg-red-50/80 border border-red-200 text-red-600 text-xs text-center">
                        {error}
                    </div>
                )}

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Final Cost Field */}
                    <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                            Final Cost <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="number"
                            min="0"
                            step="any"
                            required
                            value={finalCost}
                            onChange={(e) => setFinalCost(e.target.value)}
                            placeholder="e.g. 150000"
                            className="w-full px-3.5 py-2.5 rounded-xl bg-white/60 border border-white/50 focus:border-worker-main outline-none text-xs text-slate-800 placeholder-slate-400 transition-all font-medium"
                        />
                    </div>

                    {/* Description Field */}
                    <div>
                        <div className="flex justify-between items-center mb-1.5">
                            <label className="block text-xs font-semibold text-slate-700">
                                Description
                            </label>
                            <span className="text-[10px] text-slate-400">Optional</span>
                        </div>
                        <textarea
                            rows={3}
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="Add details about work done..."
                            className="w-full px-3.5 py-2.5 rounded-xl bg-white/60 border border-white/50 focus:border-worker-main outline-none text-xs text-slate-800 placeholder-slate-400 transition-all font-medium resize-none"
                        />
                    </div>

                    {/* Actions */}
                    <div className="pt-2 flex items-center gap-2">
                        <button
                            type="button"
                            onClick={onClose}
                            disabled={isSubmitting}
                            className="w-1/3 py-2.5 rounded-xl text-xs font-semibold text-slate-600 hover:bg-white/40 transition-all"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-2/3 py-2.5 rounded-xl bg-worker-main text-white font-semibold text-xs transition-all hover:scale-[1.02] active:scale-[0.98] shadow-3d disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isSubmitting
                                ? 'Submitting...'
                                : initialData?.finalCost
                                    ? 'Update Report'
                                    : 'Submit Report'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )

    return createPortal(modalContent, document.body)
}