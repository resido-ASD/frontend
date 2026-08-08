import { Calendar, Building2, User, MapPin } from 'lucide-react'
import { useAssignWorker } from "@/View/hooks/useAssignWorker"
import { StatusBadge } from '@/View/components/common/StatusBadge'
import { CustomSelect } from '@/View/components/common/CustomSelect'
import type { ServiceRequest } from '@/Domain/Entities/ServiceRequest'

interface Worker {
    id: number;
    name: string;
}

interface ManagerRequestsProps {
    requests: ServiceRequest[]
    workers: Worker[]
    onRefresh: () => void
}

export const ManagerRequestsList: React.FC<ManagerRequestsProps> = ({ requests, workers, onRefresh }) => {
    const { assignAndAccept, isAssigning } = useAssignWorker()

    const handleWorkerChange = async (requestId: number, workerIdStr: string) => {
        if (!workerIdStr) return
        try {
            await assignAndAccept(requestId, Number(workerIdStr))
            alert('Worker assigned and status updated successfully.')
            onRefresh()
        } catch (err) {
            console.error("The exact frontend error:", err)
            alert('An error occurred while updating the request.')
        }
    }

    return (
        <div className="space-y-4 p-4 font-sans antialiased">
            {/* Header */}
            <div className="flex justify-between items-center mb-6 border-b border-white/20 pb-3">
                <h3 className="text-xl font-bold text-slate-800 tracking-tight">Building Service Requests</h3>
                <span className="text-xs text-slate-500 font-semibold bg-white/50 backdrop-blur-sm px-3 py-1 rounded-full border border-white/60 shadow-sm">
                    Total: {requests.length}
                </span>
            </div>

            <div className="space-y-4">
                {requests.map((request) => {
                    const residentFullName = `${request.resident.firstName} ${request.resident.lastName}`
                    const formattedDate = new Date(request.created_at).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                    })

                    const workerOptions = workers.map((w) => ({
                        value: w.id,
                        label: w.name
                    }))

                    return (
                        <div
                            key={request.id}
                            className="bg-white/40 backdrop-blur-md rounded-2xl p-5 shadow-3d border border-white/50 hover:scale-[1.005] transition-all duration-200 flex flex-col md:flex-row justify-between items-start md:items-center gap-6"
                        >
                            {/* Left Side: Request Details */}
                            <div className="flex-1 space-y-3 w-full">
                                <div className="flex items-start justify-between md:justify-start md:items-center gap-3">
                                    <h3 className="text-base font-semibold text-slate-800 leading-tight capitalize">
                                        {request.title}
                                    </h3>
                                    <StatusBadge status={request.status} />
                                </div>

                                <p className="text-sm text-slate-500/90 leading-relaxed max-w-2xl">
                                    {request.description}
                                </p>

                                {/* Meta Badges */}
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
                                </div>
                            </div>

                            {/* Right Side: Manager Action */}
                            <div className="flex flex-wrap gap-3 w-full md:w-auto">
                                <CustomSelect
                                    label="Assign Staff"
                                    value={request.assigned_worker?.id || ''}
                                    options={workerOptions}
                                    placeholder="Select a worker..."
                                    disabled={isAssigning || request.status === 'completed' || request.status === 'cancelled'}
                                    onChange={(val) => handleWorkerChange(request.id, val)}
                                />

                            </div>

                        </div>
                    )
                })}
            </div>
        </div>
    )
}