import React from 'react'
import { Building2, CalendarCheck, Loader2, X } from 'lucide-react'
import type { ReservationRowProps } from '@/Domain/Types/ReservationTypes'
import { StatusBadge } from '@/View/components/common/StatusBadge'
import {
  ReservationStatus,
  reservationStatusConfig,
} from '@/Domain/Enums/ReservationEnums'
import { formatTimeRange } from '@/utils/formatters'

export const ReservationRow: React.FC<ReservationRowProps> = ({
  reservation,
  isCancelling,
  onCancel,
}) => {
  const canCancel = reservation.status === ReservationStatus.CONFIRMED

  return (
    <div className="bg-white/40 backdrop-blur-md rounded-2xl p-5 shadow-3d border border-white/50 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
      <div>
        <div className="flex items-center gap-2 mb-1.5">
          <h3 className="text-base font-semibold text-slate-800 leading-tight">
            {reservation.amenity_name}
          </h3>
          <StatusBadge
            status={reservation.status}
            config={reservationStatusConfig}
          />
        </div>

        <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500">
          <div className="flex items-center gap-1.5">
            <Building2 size={14} className="text-slate-400" />
            <span>{reservation.building_name}</span>
          </div>

          <div className="flex items-center gap-1.5">
            <CalendarCheck size={14} className="text-slate-400" />
            <span>
              {formatTimeRange(reservation.start_time, reservation.end_time)}
            </span>
          </div>
        </div>
      </div>

      {canCancel && (
        <button
          type="button"
          onClick={() => onCancel(reservation.id)}
          disabled={isCancelling}
          className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-red-50 text-red-600 text-xs font-medium border border-red-200 transition-all hover:bg-red-100 disabled:opacity-60 shrink-0"
        >
          {isCancelling ? (
            <Loader2 size={14} className="animate-spin" />
          ) : (
            <X size={14} />
          )}
          Cancel
        </button>
      )}
    </div>
  )
}