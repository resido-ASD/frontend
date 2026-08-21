import {useEffect, useState} from 'react'
import {Calendar, Building2, User, MapPin, FileSearch, Receipt} from 'lucide-react'
import {useAssignWorker} from "@/View/hooks/useAssignWorker"
import {useUpdateStatus} from "@/View/hooks/useUpdateStatus"
import {useWorkReport} from "@/View/hooks/useWorkReport"
import {useSettlement} from "@/View/hooks/useSettlement"
import {useToast} from "@/View/hooks/useToast"
import {StatusBadge} from '@/View/components/common/StatusBadge'
import {PaymentMethodBadge} from '@/View/components/common/PaymentMethodBadge'
import {CustomSelect, SelectOption} from '@/View/components/common/CustomSelect'
import {ToastStack} from '@/View/components/common/Toast'
import {ViewTaskReportModal} from '@/View/components/feature/serviceRequest/ViewTaskReportModal'
import {SettlementModal} from '@/View/components/feature/serviceRequest/SettlementModal'
import type {ServiceRequest} from '@/Domain/Entities/ServiceRequest'
import {
    PaymentMethod,
    paymentMethodConfig,
    RequestStatus,
    statusConfig
} from '@/Domain/Enums/ServiceRequestEnums'
import {formatBudget} from '@/utils/formatters'
import {useBuildingNames} from '@/View/hooks/useBuildingOptions'

interface Worker {
    id: number;
    name: string;
}

interface ManagerRequestsProps {
    requests: ServiceRequest[]
    workers: Worker[]
    onRefresh: () => void
}

export const ManagerRequestsList: React.FC<ManagerRequestsProps> = ({
                                                                        requests,
                                                                        workers,
                                                                        onRefresh
                                                                    }) => {
    const {assignAndAccept, isAssigning} = useAssignWorker()
    const {buildingName, unitNumber} = useBuildingNames()
    const {updateStatus, isUpdating} = useUpdateStatus()
    const {toasts, showToast, dismissToast} = useToast()

    const [selectedRequestIdForReport, setSelectedRequestIdForReport] = useState<number | null>(null)
    const viewReport = useWorkReport()

    const [settlementTarget, setSettlementTarget] = useState<{ requestId: number; paymentMethod: string } | null>(null)
    const settlementReport = useWorkReport()
    const settlement = useSettlement()
    const [settledMethods, setSettledMethods] = useState<Record<number, string>>({})
    const [conflictedRequestIds, setConflictedRequestIds] = useState<Set<number>>(new Set())

    const settlementRequest = requests.find((req) => req.id === settlementTarget?.requestId) || null

    useEffect(() => {
        if (selectedRequestIdForReport === null) return
        viewReport.fetchReport(selectedRequestIdForReport)
    }, [selectedRequestIdForReport])

    useEffect(() => {
        if (!settlementTarget) return
        settlementReport.fetchReport(settlementTarget.requestId)
    }, [settlementTarget])

    useEffect(() => {
        if (!settlementTarget || !settlementReport.report) return
        settlement
            .fetchPreview(settlementTarget.requestId, settlementReport.report.amount, settlementTarget.paymentMethod)
            .then((result) => {
                if (!result && settlement.previewErrorStatus === 409) {
                    setConflictedRequestIds((prev) => new Set(prev).add(settlementTarget.requestId))
                }
            })
    }, [settlementTarget, settlementReport.report])

    const handleWorkerChange = async (requestId: number, workerIdStr: string) => {
        if (!workerIdStr) return
        try {
            await assignAndAccept(requestId, Number(workerIdStr))
            showToast('success', 'Worker assigned successfully.')
            onRefresh()
        } catch (err) {
            showToast('error', 'An error occurred while assigning worker.')
        }
    }

    const handleStatusChange = async (requestId: number, newStatus: string) => {
        if (!newStatus) return
        try {
            await updateStatus(requestId, newStatus)
            showToast('success', 'Request status updated successfully.')
            onRefresh()
        } catch (err) {
            showToast('warning', 'Could not confirm the status update, refreshing the list.')
            onRefresh()
        }
    }

    const openSettlementModal = (requestId: number, method: string) => {
        if (!method) return
        setSettlementTarget({requestId, paymentMethod: method})
    }

    const closeSettlementModal = () => {
        setSettlementTarget(null)
        settlement.reset()
        settlementReport.reset()
    }

    const handleConfirmSettlement = async () => {
        if (!settlementTarget || !settlementReport.report) return

        try {
            await settlement.confirmSettlement(
                settlementTarget.requestId,
                settlementReport.report.amount,
                settlementTarget.paymentMethod
            )
            setSettledMethods((prev) => ({
                ...prev,
                [settlementTarget.requestId]: settlementTarget.paymentMethod,
            }))
            if (settlementTarget.paymentMethod === PaymentMethod.BUILDING_WALLET) {
                window.dispatchEvent(new Event('building-wallet-updated'))
            }
            showToast('success', 'Service request settled successfully.')
            closeSettlementModal()
            onRefresh()
        } catch (err) {
            if (settlement.settleErrorStatus === 409) {
                setConflictedRequestIds((prev) => new Set(prev).add(settlementTarget.requestId))
            }
            showToast('error', settlement.settleError || 'Failed to settle this service request.')
        }
    }

    const statusOptions: SelectOption[] = Object.values(RequestStatus).map((statusValue) => {
        const config = statusConfig[statusValue] || {label: statusValue, color: 'text-slate-700'}
        return {
            value: statusValue,
            label: config.label,
            colorClass: config.color
        }
    })

    const paymentOptions: SelectOption[] = Object.entries(PaymentMethod).map(([_, value]) => ({
        value: value,
        label: paymentMethodConfig[value]?.label || value
    }))

    return (
        <div className="space-y-4 p-4 font-sans antialiased max-w-6xl mx-auto">
            <div className="flex justify-between items-center mb-6 border-b border-white/20 pb-3">
                <h3 className="text-xl font-bold text-slate-800 tracking-tight">Building Service Requests</h3>
                <span
                    className="text-xs text-slate-500 font-semibold bg-white/50 backdrop-blur-sm px-3 py-1 rounded-full border border-white/60 shadow-sm">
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

                    const currentStatusConfig = statusConfig[request.status] || {color: 'text-slate-700'}
                    const isCompleted = request.status === RequestStatus.COMPLETED || request.status === 'completed'
                    const isAlreadyPaid = Boolean(request.payment_method)
                    const isSettled = Boolean(settledMethods[request.id])
                    const isConflicted = conflictedRequestIds.has(request.id)
                    const isPaid = isAlreadyPaid || isSettled
                    const isPaymentDisabled = !isCompleted || isPaid || isConflicted
                    const isAssignDisabled = isAssigning || isPaid || request.status === RequestStatus.CANCELLED

                    return (
                        <div
                            key={request.id}
                            className="bg-white/40 backdrop-blur-md rounded-2xl p-4 shadow-3d border border-white/50 hover:scale-[1.002] transition-all duration-200 flex flex-col xl:flex-row justify-between items-start xl:items-center gap-4"
                        >
                            <div className="flex-1 space-y-2 w-full">
                                <div
                                    className="flex items-start justify-between md:justify-start md:items-center gap-3">
                                    <h3 className="text-base font-semibold text-slate-800 leading-tight capitalize">
                                        {request.title}
                                    </h3>
                                    <StatusBadge status={request.status}/>
                                </div>

                                <p className="text-xs text-slate-500/90 leading-relaxed max-w-2xl">
                                    {request.description}
                                </p>

                                <div
                                    className="flex flex-wrap gap-x-3 gap-y-1.5 text-[11px] text-slate-500 font-medium pt-0.5">
                                    <div className="flex items-center gap-1">
                                        <User size={13} className="text-slate-400"/>
                                        <span>Resident: {residentFullName}</span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <Building2 size={13} className="text-slate-400"/>
                                        <span>Building {buildingName(request.building_id)}</span>
                                    </div>
                                    {request.unit_id && (
                                        <div className="flex items-center gap-1">
                                            <MapPin size={13} className="text-slate-400"/>
                                            <span>Unit {unitNumber(request.unit_id)}</span>
                                        </div>
                                    )}
                                    <div className="flex items-center gap-1">
                                        <Calendar size={13} className="text-slate-400"/>
                                        <span>{formattedDate}</span>
                                    </div>
                                    {request.budget != null && (
                                        <div className="flex items-center gap-1">
                                            <Receipt size={13} className="text-slate-400"/>
                                            <span>{formatBudget(request.budget)}</span>
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div
                                className="flex flex-wrap items-center gap-2 w-full xl:w-auto pt-2 xl:pt-0 border-t xl:border-t-0 border-white/20">
                                <CustomSelect
                                    label="Assign Staff"
                                    value={request.assigned_worker?.id || ''}
                                    options={workerOptions}
                                    placeholder={isPaid ? 'Settled' : 'Select...'}
                                    disabled={isAssignDisabled}
                                    onChange={(val) => handleWorkerChange(request.id, val)}
                                />

                                <CustomSelect
                                    label="Update Status"
                                    value={request.status}
                                    options={statusOptions}
                                    placeholder=""
                                    valueColorClass={currentStatusConfig.color}
                                    disabled={isUpdating || isCompleted || request.status === RequestStatus.CANCELLED}
                                    onChange={(val) => handleStatusChange(request.id, val)}
                                />

                                {isPaid ? (
                                    <div
                                        className="flex flex-col gap-1 w-full sm:w-40 bg-white/30 p-2 rounded-xl border border-white/40 shadow-xs">
                                        <label
                                            className="text-[9px] font-bold text-slate-500 uppercase tracking-wider pl-0.5">
                                            Payment Method
                                        </label>
                                        <PaymentMethodBadge
                                            paymentMethod={settledMethods[request.id] || request.payment_method}/>
                                    </div>
                                ) : (
                                    <CustomSelect
                                        label="Payment Method"
                                        value={request.payment_method || ''}
                                        options={paymentOptions}
                                        placeholder={
                                            isConflicted ? 'Already settled' : isCompleted ? 'Select...' : 'Pending'
                                        }
                                        disabled={isPaymentDisabled}
                                        onChange={(val) => openSettlementModal(request.id, val)}
                                    />
                                )}

                                <div
                                    className="flex flex-col gap-1 w-full sm:w-36 bg-white/30 p-2 rounded-xl border border-white/40 shadow-xs">
                                    <label
                                        className="text-[9px] font-bold text-slate-500 uppercase tracking-wider pl-0.5">
                                        Worker Report
                                    </label>
                                    <button
                                        type="button"
                                        disabled={!isCompleted}
                                        onClick={() => setSelectedRequestIdForReport(request.id)}
                                        className={`flex items-center justify-center gap-1.5 w-full py-1.5 px-2 text-xs rounded-lg font-semibold transition-all duration-150 outline-none ${
                                            isCompleted
                                                ? 'bg-slate-800 text-white hover:scale-[1.02] active:scale-[0.98] shadow-3d cursor-pointer'
                                                : 'bg-white/50 border border-slate-200/60 text-slate-400 cursor-not-allowed opacity-50'
                                        }`}
                                    >
                                        <FileSearch size={14}/>
                                        <span>View Report</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    )
                })}
            </div>

            <ViewTaskReportModal
                isOpen={selectedRequestIdForReport !== null}
                isLoading={viewReport.isLoading}
                error={viewReport.error}
                onClose={() => {
                    setSelectedRequestIdForReport(null)
                    viewReport.reset()
                }}
                reportData={
                    viewReport.report
                        ? {
                            finalCost: viewReport.report.amount,
                            description: viewReport.report.description,
                            submittedAt: viewReport.report.submittedAt,
                        }
                        : null
                }
            />

            <SettlementModal
                isOpen={settlementTarget !== null}
                request={settlementRequest}
                paymentMethod={settlementTarget?.paymentMethod || ''}
                report={settlementReport.report}
                isLoadingReport={settlementReport.isLoading}
                reportError={settlementReport.error}
                preview={settlement.preview}
                isPreviewing={settlement.isPreviewing}
                previewError={settlement.previewError}
                isSettling={settlement.isSettling}
                settleError={settlement.settleError}
                onClose={closeSettlementModal}
                onConfirm={handleConfirmSettlement}
            />

            <ToastStack toasts={toasts} onDismiss={dismissToast}/>
        </div>
    )
}