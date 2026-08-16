import {createPortal} from 'react-dom'
import {X, Wallet, AlignLeft, CheckCircle2, Loader2} from 'lucide-react'
import {formatBudget} from '@/utils/formatters'

interface ViewTaskReportModalProps {
    isOpen: boolean
    isLoading?: boolean
    error?: string | null
    onClose: () => void
    reportData?: {
        finalCost: number
        description?: string
        submittedAt?: string
    } | null
}

export const ViewTaskReportModal: React.FC<ViewTaskReportModalProps> = ({
                                                                            isOpen,
                                                                            isLoading = false,
                                                                            error = null,
                                                                            onClose,
                                                                            reportData,
                                                                        }) => {
    if (!isOpen) return null

    const formattedCost = reportData?.finalCost
        ? formatBudget(reportData.finalCost)
        : 'N/A'

    const modalContent = (
        <div
            className="fixed inset-0 z-[99999] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md animate-in fade-in duration-200">
            <div
                className="w-full max-w-sm bg-white/50 backdrop-blur-xl rounded-3xl p-6 shadow-3d border border-white/60 relative">
                <button
                    type="button"
                    onClick={onClose}
                    className="absolute top-5 right-5 text-slate-400 hover:text-slate-600 transition-colors"
                >
                    <X size={20}/>
                </button>

                <div className="text-center mb-6">
                    <div
                        className="inline-flex items-center justify-center w-10 h-10 rounded-2xl bg-emerald-500/10 text-emerald-600 mb-2">
                        <CheckCircle2 size={22}/>
                    </div>
                    <h2 className="text-xl font-bold text-slate-800">Worker Task Report</h2>
                    <p className="text-xs text-slate-500 mt-1">Review completed job details</p>
                </div>

                {isLoading && (
                    <div className="flex items-center justify-center gap-2 py-8 text-xs text-slate-500">
                        <Loader2 size={16} className="animate-spin"/>
                        Loading report...
                    </div>
                )}

                {!isLoading && error && (
                    <div className="p-3.5 rounded-2xl bg-red-50/80 border border-red-200 text-red-600 text-xs text-center">
                        {error}
                    </div>
                )}

                {!isLoading && !error && (
                    <div className="space-y-4">
                        <div className="p-3.5 rounded-2xl bg-white/60 border border-white/50 shadow-xs">
                            <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-1">
                                <Wallet size={14} className="text-emerald-600"/>
                                <span>Submitted Final Cost</span>
                            </div>
                            <div className="text-base font-bold text-slate-800 pl-6">
                                {formattedCost}
                            </div>
                        </div>

                        <div className="p-3.5 rounded-2xl bg-white/60 border border-white/50 shadow-xs">
                            <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-1">
                                <AlignLeft size={14} className="text-slate-500"/>
                                <span>Worker Remarks</span>
                            </div>
                            <p className="text-xs text-slate-700 leading-relaxed pl-6 whitespace-pre-wrap">
                                {reportData?.description || 'No additional description provided.'}
                            </p>
                        </div>
                    </div>
                )}

                <div className="pt-6">
                    <button
                        type="button"
                        onClick={onClose}
                        className="w-full py-2.5 rounded-xl bg-slate-800 text-white font-semibold text-xs transition-all hover:bg-slate-700 active:scale-[0.98] shadow-3d"
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    )

    return createPortal(modalContent, document.body)
}