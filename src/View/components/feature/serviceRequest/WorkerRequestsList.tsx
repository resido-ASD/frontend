import { Calendar, Building2, User, MapPin, Wallet, Loader2 } from 'lucide-react'
import { useAssignedServiceRequests } from "@/View/hooks/useAssignedServiceRequests"
import { useUpdateStatus } from "@/View/hooks/useUpdateStatus"
import { RequestStatus, statusConfig } from '@/Domain/Enums/ServiceRequestEnums'
import { authService } from '@/Infrastructure/Services/AuthService'
import { StatusBadge } from '@/View/components/common/StatusBadge'
import { PaymentMethodBadge } from '@/View/components/common/PaymentMethodBadge'
import { formatRequestDate, getUserFullName, formatBudget } from '@/utils/formatters'

export const WorkerRequestsList: React.FC = () => {
    const currentUser = authService.getUser()

    const { requests, isLoading, error, refetch } = useAssignedServiceRequests(currentUser?.id)
    const { updateStatus, isUpdating } = useUpdateStatus()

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

    if (isLoading) {
        return (
            <div className="flex h-64 items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
            </div>
        )
    }

    if (error) {
        return (
            <div className="p-4 mx-4 bg-red-50/50 backdrop-blur-md rounded-2xl border border-red-200/60 text-red-700 text-sm font-sans">
                Error loading your tasks: {error}
            </div>
        )
    }

    return (
        <div className="space-y-4 p-4 font-sans antialiased max-w-5xl mx-auto">
            <div className="flex justify-between items-center mb-6 border-b border-white/20 pb-3">
                <h3 className="text-xl font-bold text-slate-800 tracking-tight">My Assigned Tasks</h3>
                <span className="text-xs text-slate-500 font-semibold bg-white/50 backdrop-blur-sm px-3 py-1 rounded-full border border-white/60 shadow-sm">
                    Tasks: {requests.length}
                </span>
            </div>

            {requests.length === 0 ? (
                <div className="text-center py-12 text-sm text-slate-400 font-medium bg-white/20 backdrop-blur-md rounded-2xl border border-white/40">
                    No tasks assigned to you yet.
                </div>
            ) : (
                <div className="space-y-4">
                    {requests.map((request) => {
                        const residentFullName = getUserFullName(request.resident)
                        const formattedDate = formatRequestDate(request.created_at)
                        const formattedBudget = formatBudget(request.budget)
                        const currentConfig = statusConfig[request.status] || { color: 'text-slate-700' }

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
                                        <StatusBadge status={request.status} />
                                        <PaymentMethodBadge paymentMethod={request.payment_method} />
                                    </div>

                                    <p className="text-sm text-slate-500/90 leading-relaxed max-w-2xl">
                                        {request.description}
                                    </p>

                                    <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate-500 font-medium pt-1">
                                        <div className="flex items-center gap-1.5">
                                            <User size={14} className="text-slate-400" />
                                            <span>Resident: {residentFullName}</span>
                                        </div>
                                        <div className="flex items-center gap-1.5">
                                            <Building2 size={14} className="text-slate-400" />
                                            <span>Building #{request.building_id}</span>
                                        </div>
                                        {request.unit_id && (
                                            <div className="flex items-center gap-1.5">
                                                <MapPin size={14} className="text-slate-400" />
                                                <span>Unit #{request.unit_id}</span>
                                            </div>
                                        )}
                                        <div className="flex items-center gap-1.5">
                                            <Calendar size={14} className="text-slate-400" />
                                            <span>{formattedDate}</span>
                                        </div>
                                        {formattedBudget && (
                                            <div className="flex items-center gap-1.5">
                                                <Wallet size={14} className="text-slate-400" />
                                                <span>Budget: {formattedBudget}</span>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <div className="w-full md:w-auto flex flex-col gap-1.5 min-w-[220px] bg-white/30 p-3 rounded-xl border border-white/40 shadow-sm">
                                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider pl-0.5">
                                        Update Status
                                    </label>
                                    <div className="relative">
                                        <select
                                            disabled={isUpdating || request.status === 'completed' || request.status === 'cancelled'}
                                            value={request.status}
                                            onChange={(e) => handleStatusChange(request.id, e.target.value)}
                                            className={`appearance-none bg-white/80 border border-slate-200/60 text-xs rounded-lg block w-full p-2.5 pr-8 outline-none transition-all duration-150 focus:bg-white focus:ring-4 focus:ring-blue-500/10 disabled:opacity-50 disabled:cursor-not-allowed font-semibold shadow-inner cursor-pointer ${currentConfig.color}`}
                                        >
                                            {Object.values(RequestStatus).map((statusValue) => {
                                                const config = statusConfig[statusValue] || { label: statusValue, color: 'text-slate-700' }
                                                return (
                                                    <option
                                                        key={statusValue}
                                                        value={statusValue}
                                                        className={`capitalize font-semibold ${config.color}`}
                                                    >
                                                        {config.label}
                                                    </option>
                                                )
                                            })}
                                        </select>
                                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2.5 text-slate-400">
                                            <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                                                <path d="M7 10l5 5 5-5H7z"/>
                                            </svg>
                                        </div>
                                    </div>
                                </div>

                            </div>
                        )
                    })}
                </div>
            )}
        </div>
    )
}