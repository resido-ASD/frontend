import React from 'react'
import { CheckCircle2, Clock, Loader2, User } from 'lucide-react'
import type { ReservationReportDetail } from '@/Domain/Entities/ReservationReport'
import { StatusBadge } from '@/View/components/common/StatusBadge'
import {
  ReservationStatus,
  reservationStatusConfig,
} from '@/Domain/Enums/ReservationEnums'
import { formatTimeRange } from '@/utils/formatters'

interface ReservationDetailRowProps {
  detail: ReservationReportDetail
  isMarking: boolean
  onMarkAttended: (detail: ReservationReportDetail) => void
}

export const ReservationDetailRow: React.FC<ReservationDetailRowProps> = ({
  detail,
  isMarking,
  onMarkAttended,
}) => {
  const hasEnded = new Date(detail.end_time).getTime() <= Date.now()
  const canMarkAttended =
    detail.status === ReservationStatus.CONFIRMED && hasEnded

  return (
    <div className="flex flex-col gap-2 rounded-xl border border-white/40 bg-white/50 px-3 py-2.5 md:flex-row md:items-center md:justify-between">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <span className="flex items-center gap-1 text-sm font-semibold text-slate-800">
            <User size={13} className="text-slate-400" />
            {detail.resident_full_name || detail.resident_username}
          </span>
          <StatusBadge
            status={detail.status}
            config={reservationStatusConfig}
          />
        </div>

        <div className="mt-1 flex flex-wrap gap-x-4 gap-y-0.5 text-xs text-slate-500">
          <span className="inline-flex items-center gap-1">
            <Clock size={12} className="text-slate-400" />
            {formatTimeRange(detail.start_time, detail.end_time)}
          </span>
          <span>@{detail.resident_username}</span>
        </div>
      </div>

      {canMarkAttended && (
        <button
          type="button"
          disabled={isMarking}
          onClick={() => onMarkAttended(detail)}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white transition-all hover:bg-blue-700 disabled:opacity-60"
        >
          {isMarking ? (
            <Loader2 size={13} className="animate-spin" />
          ) : (
            <CheckCircle2 size={13} />
          )}
          {isMarking ? 'Marking...' : 'Mark attended'}
        </button>
      )}
    </div>
  )
}
