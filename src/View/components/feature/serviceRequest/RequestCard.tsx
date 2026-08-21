import React from 'react'
import { Calendar, Building2, User, MapPin, Wallet } from 'lucide-react'
import type { RequestCardProps } from '@/Domain/Types/ServiceRequestTypes'
import { StatusBadge } from '@/View/components/common/StatusBadge'
import { PaymentMethodBadge } from '@/View/components/common/PaymentMethodBadge'
import { formatRequestDate, getUserFullName, formatBudget } from '@/utils/formatters'
import { useBuildingNames } from '@/View/hooks/useBuildingOptions'

export const RequestCard: React.FC<RequestCardProps> = ({ request }) => {
  const { buildingName, unitNumber } = useBuildingNames()
  const formattedDate = formatRequestDate(request.created_at)
  const residentFullName = getUserFullName(request.resident)
  const workerFullName = request.assigned_worker
    ? getUserFullName(request.assigned_worker)
    : null
  const formattedBudget = formatBudget(request.budget)

  return (
    <div className="bg-white/40 backdrop-blur-md rounded-2xl p-5 shadow-3d border border-white/50 hover:scale-[1.01] transition-all duration-200">
      <div className="flex items-start justify-between gap-3 mb-3">
        <h3 className="text-base font-semibold text-slate-800 leading-tight">
          {request.title}
        </h3>

        <div className="flex flex-col items-end gap-1.5 shrink-0">
          <StatusBadge status={request.status} />
          <PaymentMethodBadge paymentMethod={request.payment_method} />
        </div>
      </div>

      <p className="text-sm text-slate-500 mb-4 line-clamp-2">
        {request.description}
      </p>

      <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate-500">
        <div className="flex items-center gap-1.5">
          <User size={14} className="text-slate-400" />
          <span>{residentFullName}</span>
        </div>

        <div className="flex items-center gap-1.5">
          <Building2 size={14} className="text-slate-400" />
          <span>Building {buildingName(request.building_id)}</span>
        </div>

        {request.unit_id && (
          <div className="flex items-center gap-1.5">
            <MapPin size={14} className="text-slate-400" />
            <span>Unit {unitNumber(request.unit_id)}</span>
          </div>
        )}

        <div className="flex items-center gap-1.5">
          <Calendar size={14} className="text-slate-400" />
          <span>{formattedDate}</span>
        </div>

        {workerFullName && (
          <div className="flex items-center gap-1.5">
            <User size={14} className="text-slate-400" />
            <span>Assigned: {workerFullName}</span>
          </div>
        )}

        {formattedBudget && (
          <div className="flex items-center gap-1.5">
            <Wallet size={14} className="text-slate-400" />
            <span>Budget: {formattedBudget}</span>
          </div>
        )}
      </div>
    </div>
  )
}