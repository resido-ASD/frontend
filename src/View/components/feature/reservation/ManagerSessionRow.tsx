import React from 'react'
import { Building2, CalendarCheck } from 'lucide-react'
import type { ManagedAmenitySession } from '@/Domain/Entities/Amenity'
import { StatusBadge } from '@/View/components/common/StatusBadge'
import { sessionStatusConfig } from '@/Domain/Enums/ReservationEnums'
import { formatTimeRange } from '@/utils/formatters'

interface ManagerSessionRowProps {
  session: ManagedAmenitySession
}

export const ManagerSessionRow: React.FC<ManagerSessionRowProps> = ({
  session,
}) => {
  return (
    <div className="flex flex-col gap-2 rounded-2xl border border-white/50 bg-white/40 p-4 shadow-xs backdrop-blur-md md:flex-row md:items-center md:justify-between">
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="text-base font-semibold text-slate-800">
            {session.amenity_name}
          </h3>
          <StatusBadge status={session.status} config={sessionStatusConfig} />
        </div>

        <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500">
          <span className="inline-flex items-center gap-1">
            <Building2 size={13} className="text-slate-400" />
            {session.building_name}
          </span>
          <span className="inline-flex items-center gap-1">
            <CalendarCheck size={13} className="text-slate-400" />
            {formatTimeRange(session.start_time, session.end_time)}
          </span>
        </div>
      </div>
    </div>
  )
}
