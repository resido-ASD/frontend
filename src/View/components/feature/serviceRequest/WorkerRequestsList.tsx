import {useState} from "react"
import {Calendar, Building2, User, MapPin, Wallet, Loader2, FileCheck} from 'lucide-react'
import {useAssignedServiceRequests} from "@/View/hooks/useAssignedServiceRequests"
import {useUpdateStatus} from "@/View/hooks/useUpdateStatus"
import {useSubmitTaskReport} from "@/View/hooks/useSubmitTaskReport"
import {RequestStatus, statusConfig} from '@/Domain/Enums/ServiceRequestEnums'
import {authService} from '@/Infrastructure/Services/AuthService'
import {StatusBadge} from '@/View/components/common/StatusBadge'
import {PaymentMethodBadge} from '@/View/components/common/PaymentMethodBadge'
import {CustomSelect, SelectOption} from '@/View/components/common/CustomSelect'
import {TaskReportModal} from '@/View/components/feature/serviceRequest/TaskReportModal'
import {formatRequestDate, getUserFullName, formatBudget} from '@/utils/formatters'

export const WorkerRequestsList: React.FC = () => {
    const currentUser = authService.getUser()

    const {requests, isLoading, error, refetch} = useAssignedServiceRequests(currentUser?.id)
    const {updateStatus, isUpdating} = useUpdateStatus()
    const {submitReport, isSubmitting} = useSubmitTaskReport()

    // Manage active modal state by holding the selected request ID
    const [selectedRequestIdForReport, setSelectedRequestIdForReport] = useState<number | null>(null)

    // Find active request selected for report modal
    const selectedRequest = requests.find((req) => req.id === selectedRequestIdForReport)

    const handleStatusChange = async (requestId: number, newStatus: string) => {
        if (!newStatus) return
        try {
            await updateStatus(requestId, newStatus)
            alert('Request status updated successfully.')
            void refetch()
        } catch (err) {
            console.warn("Status update handled with fallback refetch:", err)
            void refetch()
        }
    }

    const handleReportSubmit = async (reportData: { finalCost: number; description?: string }) => {
        if (selectedRequestIdForReport === null) return
        try {
            await submitReport(selectedRequestIdForReport, reportData)
            alert('Task report submitted successfully.')
            void refetch()
        } catch (err: any) {
            alert(err?.message || 'Failed to submit report.')
        }
    }

    if (isLoading) {
        return (
            <div className="flex h-64 items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-blue-500"/>
            </div>
        )
    }

    if (error) {
        return (
            <div
                className="p-4 mx-4 bg-red-50/50 backdrop-blur-md rounded-2xl border border-red-200/60 text-red-700 text-sm font-sans">
                Error loading your tasks: {error}
            </div>
        )
    }

    const statusOptions: SelectOption[] = Object.values(RequestStatus).map((statusValue) => {
        const config = statusConfig[statusValue] || {label: statusValue, color: 'text-slate-700'}
        return {
            value: statusValue,
            label: config.label,
            colorClass: config.color
        }
    })

    return (
        <div className="space-y-4 p-4 font-sans antialiased max-w-5xl mx-auto">
            <div className="flex justify-between items-center mb-6 border-b border-white/20 pb-3">
                <h3 className="text-xl font-bold text-slate-800 tracking-tight">My Assigned Tasks</h3>
                <span
                    className="text-xs text-slate-500 font-semibold bg-white/50 backdrop-blur-sm px-3 py-1 rounded-full border border-white/60 shadow-sm">
                    Tasks: {requests.length}
                </span>
            </div>

            {requests.length === 0 ? (
                <div
                    className="text-center py-12 text-sm text-slate-400 font-medium bg-white/20 backdrop-blur-md rounded-2xl border border-white/40">
                    No tasks assigned to you yet.
                </div>
            ) : (
                <div className="space-y-4">
                    {requests.map((request) => {
                        const residentFullName = getUserFullName(request.resident)
                        const formattedDate = formatRequestDate(request.created_at)
                        const formattedBudget = formatBudget(request.budget)
                        const currentConfig = statusConfig[request.status] || {color: 'text-slate-700'}
                        const isCompleted = request.status === RequestStatus.COMPLETED || request.status === 'completed'

                        // Check if a report already exists on this request object
                        const hasReport = Boolean((request as any)?.report)

                        return (
                            <div
                                key={request.id}
                                className="bg-white/40 backdrop-blur-md rounded-2xl p-5 shadow-3d border border-white/50 hover:scale-[1.005] transition-all duration-200 flex flex-col md:flex-row justify-between items-start md:items-center gap-6"
                            >
                                <div className="flex-1 space-y-3 w-full">
                                    <div className="flex flex-wrap items-center gap-3">
                                        <h3 className="text-base font-semibold text-slate-800 leading-tight capitalize">
                                            {request.title}
                                        </h3>
                                        <StatusBadge status={request.status}/>
                                        <PaymentMethodBadge paymentMethod={request.payment_method}/>
                                    </div>

                                    <p className="text-sm text-slate-500/90 leading-relaxed max-w-2xl">
                                        {request.description}
                                    </p>

                                    <div
                                        className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate-500 font-medium pt-1">
                                        <div className="flex items-center gap-1.5">
                                            <User size={14} className="text-slate-400"/>
                                            <span>Resident: {residentFullName}</span>
                                        </div>
                                        <div className="flex items-center gap-1.5">
                                            <Building2 size={14} className="text-slate-400"/>
                                            <span>Building #{request.building_id}</span>
                                        </div>
                                        {request.unit_id && (
                                            <div className="flex items-center gap-1.5">
                                                <MapPin size={14} className="text-slate-400"/>
                                                <span>Unit #{request.unit_id}</span>
                                            </div>
                                        )}
                                        <div className="flex items-center gap-1.5">
                                            <Calendar size={14} className="text-slate-400"/>
                                            <span>{formattedDate}</span>
                                        </div>
                                        {formattedBudget && (
                                            <div className="flex items-center gap-1.5">
                                                <Wallet size={14} className="text-slate-400"/>
                                                <span>Budget: {formattedBudget}</span>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* Actions Container */}
                                <div className="flex flex-wrap items-end gap-2.5 w-full md:w-auto">
                                    <CustomSelect
                                        label="Update Status"
                                        value={request.status}
                                        options={statusOptions}
                                        placeholder=""
                                        valueColorClass={currentConfig.color}
                                        disabled={isUpdating || isCompleted || request.status === 'cancelled'}
                                        onChange={(val) => handleStatusChange(request.id, val)}
                                    />

                                    {/* Submit / Edit Report Container */}
                                    <div
                                        className="flex flex-col gap-1 w-full sm:w-40 bg-white/30 p-2 rounded-xl border border-white/40 shadow-xs">
                                        <label
                                            className="text-[9px] font-bold text-slate-500 uppercase tracking-wider pl-0.5">
                                            Task Report
                                        </label>
                                        <button
                                            type="button"
                                            disabled={!isCompleted}
                                            onClick={() => setSelectedRequestIdForReport(request.id)}
                                            className={`flex items-center justify-center gap-1.5 w-full py-1.5 px-2 text-xs rounded-lg font-semibold transition-all duration-150 outline-none ${
                                                isCompleted
                                                    ? 'bg-worker-main text-white hover:scale-[1.02] active:scale-[0.98] shadow-3d cursor-pointer'
                                                    : 'bg-white/50 border border-slate-200/60 text-slate-400 cursor-not-allowed opacity-50'
                                            }`}
                                        >
                                            <FileCheck size={14}/>
                                            <span>{hasReport ? 'Edit Report' : 'Submit Report'}</span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                </div>
            )}

            {/* Modal for Report Submission / Editing */}
            <TaskReportModal
                isOpen={selectedRequestIdForReport !== null}
                isSubmitting={isSubmitting}
                initialData={(selectedRequest as any)?.report}
                onClose={() => setSelectedRequestIdForReport(null)}
                onSubmit={handleReportSubmit}
            />
        </div>
    )
}