import React from 'react'
import { BarChart3, CalendarDays, ChevronDown, Users } from 'lucide-react'
import type {
  AmenityReservationReport,
  ReservationReportDetail,
} from '@/Domain/Entities/ReservationReport'
import { ReservationStatus } from '@/Domain/Enums/ReservationEnums'
import { ReservationDetailRow } from '@/View/components/feature/reservation/ReservationDetailRow'
import { formatMinutes, formatPercent } from '@/utils/formatters'

interface AmenityReportCardProps {
  amenity: AmenityReservationReport
  details: ReservationReportDetail[]
  expanded: boolean
  onToggle: () => void
  markingId: number | null
  onMarkAttended: (detail: ReservationReportDetail) => void
}

export const AmenityReportCard: React.FC<AmenityReportCardProps> = ({
  amenity,
  details,
  expanded,
  onToggle,
  markingId,
  onMarkAttended,
}) => {
  const confirmedCount = details.filter(
    (detail) => detail.status === ReservationStatus.CONFIRMED
  ).length
  const attendedCount = details.filter(
    (detail) => detail.status === ReservationStatus.ATTENDED
  ).length
  const cancelledCount = details.filter(
    (detail) => detail.status === ReservationStatus.CANCELLED
  ).length

  const counts = [
    { label: 'Total', value: details.length },
    { label: 'Confirmed', value: confirmedCount },
    { label: 'Attended', value: attendedCount },
    { label: 'Cancelled', value: cancelledCount },
  ]

  return (
    <div className="rounded-2xl border border-white/50 bg-white/40 p-4 shadow-xs backdrop-blur-md">
      <button type="button" onClick={onToggle} className="w-full text-left">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-base font-semibold text-slate-800">
              {amenity.amenity_name}
            </h3>

            <div className="mt-0.5 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500">
              <span className="inline-flex items-center gap-1">
                <Users size={13} className="text-slate-400" />
                Capacity {amenity.capacity}
              </span>
              <span className="inline-flex items-center gap-1">
                <CalendarDays size={13} className="text-slate-400" />
                {amenity.ended_sessions_count} ended sessions
              </span>
              <span className="inline-flex items-center gap-1">
                <BarChart3 size={13} className="text-slate-400" />
                Utilization {formatPercent(amenity.utilization_percentage)}
              </span>
              <span className="inline-flex items-center gap-1">
                <BarChart3 size={13} className="text-slate-400" />
                Capacity time{' '}
                {formatMinutes(amenity.reserved_capacity_time_minutes)} /{' '}
                {formatMinutes(amenity.available_capacity_time_minutes)}
              </span>
            </div>
          </div>

          <ChevronDown
            size={18}
            className={`text-slate-400 transition-transform ${expanded ? 'rotate-180' : ''}`}
          />
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {counts.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl bg-white/60 px-3 py-2 text-center"
            >
              <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                {stat.label}
              </p>
              <p className="text-base font-bold text-slate-800">
                {stat.value}
              </p>
            </div>
          ))}
        </div>
      </button>

      {expanded && (
        <div className="mt-3 border-t border-white/40 pt-3">
          {details.length === 0 ? (
            <p className="py-4 text-center text-xs text-slate-500">
              No reservations match the selected filters.
            </p>
          ) : (
            <div className="flex flex-col gap-2">
              {details.map((detail) => (
                <ReservationDetailRow
                  key={detail.id}
                  detail={detail}
                  isMarking={markingId === detail.id}
                  onMarkAttended={onMarkAttended}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
