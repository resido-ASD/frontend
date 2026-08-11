import React from 'react'
import { Building2, CalendarCheck, Loader2, Users } from 'lucide-react'
import type { AmenitySessionCardProps } from '@/Domain/Types/ReservationTypes'
import { formatTimeRange } from '@/utils/formatters'

export const AmenitySessionCard: React.FC<AmenitySessionCardProps> = ({
  session,
  isBooking,
  onBook,
}) => {
  const isFull = session.remaining_capacity <= 0

  return (
    <div className="bg-white/40 backdrop-blur-md rounded-2xl p-5 shadow-3d border border-white/50 hover:scale-[1.01] transition-all duration-200 flex flex-col gap-3">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold text-slate-800 leading-tight">
            {session.amenity_name}
          </h3>

          {session.description && (
            <p className="text-xs text-slate-500 mt-1 line-clamp-2">
              {session.description}
            </p>
          )}
        </div>

        <span
          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium shrink-0 ${
            isFull
              ? 'bg-red-100 text-red-700'
              : 'bg-green-100 text-green-700'
          }`}
        >
          {isFull ? 'Full' : `${session.remaining_capacity} spots left`}
        </span>
      </div>

      <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate-500">
        <div className="flex items-center gap-1.5">
          <Building2 size={14} className="text-slate-400" />
          <span>{session.building_name}</span>
        </div>

        <div className="flex items-center gap-1.5">
          <CalendarCheck size={14} className="text-slate-400" />
          <span>{formatTimeRange(session.start_time, session.end_time)}</span>
        </div>

        <div className="flex items-center gap-1.5">
          <Users size={14} className="text-slate-400" />
          <span>Capacity: {session.capacity}</span>
        </div>
      </div>

      <button
        type="button"
        onClick={() => onBook(session.id)}
        disabled={isFull || isBooking}
        className="self-start inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-resident-main text-white text-sm font-medium transition-all hover:scale-[1.02] active:scale-[0.98] shadow-3d disabled:opacity-60 disabled:hover:scale-100"
      >
        {isBooking ? (
          <>
            Booking
            <Loader2 size={16} className="animate-spin" />
          </>
        ) : isFull ? (
          'Fully booked'
        ) : (
          'Book this session'
        )}
      </button>
    </div>
  )
}