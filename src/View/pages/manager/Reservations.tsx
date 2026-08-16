import { useState } from 'react'
import {
  BarChart3,
  CalendarCheck,
  CalendarDays,
  CheckCircle2,
  Percent,
  Search,
  TrendingDown,
  UserCheck,
  XCircle,
} from 'lucide-react'
import type { ReservationReportDetail } from '@/Domain/Entities/ReservationReport'
import { ReservationStatus } from '@/Domain/Enums/ReservationEnums'
import { useManagerReservationReport } from '@/View/hooks/useManagerReservationReport'
import { useManagedSessions } from '@/View/hooks/useManagedSessions'
import { StatCard } from '@/View/components/common/StatCard'
import { AmenityReportCard } from '@/View/components/feature/reservation/AmenityReportCard'
import { ManagerSessionRow } from '@/View/components/feature/reservation/ManagerSessionRow'
import { CustomSelect } from '@/View/components/common/CustomSelect'
import type { SelectOption } from '@/View/components/common/CustomSelect'
import { formatPercent } from '@/utils/formatters'

type ReservationsTab = 'report' | 'sessions'

export function ManagerReservations() {
  const [activeTab, setActiveTab] = useState<ReservationsTab>('report')
  const [buildingFilter, setBuildingFilter] = useState('')
  const [amenityFilter, setAmenityFilter] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [sessionStatusFilter, setSessionStatusFilter] = useState('')
  const [expandedAmenityId, setExpandedAmenityId] = useState<number | null>(
    null
  )

  const {
    report,
    isLoading,
    error,
    refetch,
    markAttended,
    markingId,
    markError,
  } = useManagerReservationReport()

  const {
    sessions,
    isLoading: isLoadingSessions,
    error: sessionsError,
    refetch: refetchSessions,
  } = useManagedSessions()

  const buildings = report?.buildings ?? []
  const summary = report?.summary

  const selectedBuilding =
    buildings.find(
      (building) => building.building_id === Number(buildingFilter)
    ) ?? null

  const buildingOptions: SelectOption[] = buildings.map((building) => ({
    value: building.building_id,
    label: building.building_name,
  }))

  const amenityOptions: SelectOption[] = (selectedBuilding?.amenities ?? []).map(
    (amenity) => ({
      value: amenity.amenity_id,
      label: amenity.amenity_name,
    })
  )

  const statusOptions: SelectOption[] = [
    { value: ReservationStatus.CONFIRMED, label: 'Confirmed' },
    { value: ReservationStatus.ATTENDED, label: 'Attended' },
    { value: ReservationStatus.CANCELLED, label: 'Cancelled' },
  ]

  const sessionStatusOptions: SelectOption[] = [
    { value: 'active', label: 'Active' },
    { value: 'inactive', label: 'Inactive' },
  ]

  const visibleAmenities = selectedBuilding
    ? amenityFilter
      ? selectedBuilding.amenities.filter(
          (amenity) => amenity.amenity_id === Number(amenityFilter)
        )
      : selectedBuilding.amenities
    : buildings.flatMap((building) => building.amenities)

  const filterDetails = (details: ReservationReportDetail[]) => {
    const query = searchTerm.trim().toLowerCase()

    return details.filter((detail) => {
      const matchesStatus = !statusFilter || detail.status === statusFilter
      const matchesSearch =
        !query ||
        detail.resident_full_name.toLowerCase().includes(query) ||
        detail.resident_username.toLowerCase().includes(query)

      return matchesStatus && matchesSearch
    })
  }

  const filteredSessions = sessionStatusFilter
    ? sessions.filter((session) => session.status === sessionStatusFilter)
    : sessions

  const handleBuildingChange = (value: string) => {
    setBuildingFilter(value)
    setAmenityFilter('')
  }

  const tabButtonClass = (isActive: boolean) =>
    `inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
      isActive
        ? 'bg-manager-main text-white shadow-3d'
        : 'bg-white/40 text-slate-600 border border-white/50'
    }`

  const renderLoading = () => (
    <div className="flex justify-center py-16">
      <p className="animate-pulse text-slate-500">Loading data...</p>
    </div>
  )

  const renderError = (message: string, onRetry: () => void) => (
    <div className="mt-4 rounded-xl bg-red-100 px-4 py-3">
      <p className="text-sm text-red-700">{message}</p>
      <button
        type="button"
        onClick={onRetry}
        className="mt-2 text-xs font-semibold text-red-600 underline hover:text-red-800"
      >
        Retry
      </button>
    </div>
  )

  return (
    <div className="px-4 pb-28 pt-2 md:ml-24 md:px-8 md:py-8">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-3xl font-bold text-slate-800">
          Reservations report
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Booking and usage statistics for the buildings you manage.
        </p>

        <div className="mt-6 flex gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('report')}
            className={tabButtonClass(activeTab === 'report')}
          >
            <BarChart3 size={16} />
            Report
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('sessions')}
            className={tabButtonClass(activeTab === 'sessions')}
          >
            <CalendarDays size={16} />
            Sessions
          </button>
        </div>

        {activeTab === 'report' && (
          <>
            {isLoading && renderLoading()}

            {!isLoading && error && renderError(error, refetch)}

            {!isLoading && !error && report && (
              <>
                {summary && (
                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <div className="w-[calc(50%-0.375rem)] sm:w-[calc(33.333%-0.5rem)] lg:w-[calc(25%-0.5625rem)]">
                      <StatCard
                        label="Total reservations"
                        value={String(summary.total_reservations)}
                        icon={CalendarCheck}
                      />
                    </div>
                    <div className="w-[calc(50%-0.375rem)] sm:w-[calc(33.333%-0.5rem)] lg:w-[calc(25%-0.5625rem)]">
                      <StatCard
                        label="Confirmed"
                        value={String(summary.confirmed_count)}
                        icon={CheckCircle2}
                        accent="emerald"
                      />
                    </div>
                    <div className="w-[calc(50%-0.375rem)] sm:w-[calc(33.333%-0.5rem)] lg:w-[calc(25%-0.5625rem)]">
                      <StatCard
                        label="Attended"
                        value={String(summary.attended_count)}
                        icon={UserCheck}
                        accent="blue"
                      />
                    </div>
                    <div className="w-[calc(50%-0.375rem)] sm:w-[calc(33.333%-0.5rem)] lg:w-[calc(25%-0.5625rem)]">
                      <StatCard
                        label="Cancelled"
                        value={String(summary.cancelled_count)}
                        icon={XCircle}
                        accent="red"
                      />
                    </div>
                    <div className="w-[calc(50%-0.375rem)] sm:w-[calc(33.333%-0.5rem)] lg:w-[calc(25%-0.5625rem)]">
                      <StatCard
                        label="Utilization"
                        value={formatPercent(summary.utilization_percentage)}
                        icon={BarChart3}
                        accent="amber"
                      />
                    </div>
                    <div className="w-[calc(50%-0.375rem)] sm:w-[calc(33.333%-0.5rem)] lg:w-[calc(25%-0.5625rem)]">
                      <StatCard
                        label="Cancellation rate"
                        value={formatPercent(summary.cancellation_percentage)}
                        icon={TrendingDown}
                        accent="red"
                      />
                    </div>
                    <div className="w-[calc(50%-0.375rem)] sm:w-[calc(33.333%-0.5rem)] lg:w-[calc(25%-0.5625rem)]">
                      <StatCard
                        label="Attendance rate"
                        value={formatPercent(summary.attendance_percentage)}
                        icon={Percent}
                        accent="blue"
                      />
                    </div>
                  </div>
                )}

                {markError && (
                  <div className="mt-4 rounded-xl bg-red-100 px-4 py-3">
                    <p className="text-sm text-red-700">{markError}</p>
                  </div>
                )}

                {buildings.length === 0 ? (
                  <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-white/40 p-10 text-center">
                    <p className="text-sm font-medium text-slate-600">
                      No reservation data available yet.
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Ended sessions and their bookings will appear here.
                    </p>
                  </div>
                ) : (
                  <>
                    <div className="mt-6 flex flex-wrap items-end gap-3">
                      <CustomSelect
                        label="Building"
                        value={buildingFilter}
                        options={buildingOptions}
                        placeholder="All buildings"
                        onChange={handleBuildingChange}
                      />
                      <CustomSelect
                        label="Amenity"
                        value={amenityFilter}
                        options={amenityOptions}
                        placeholder={
                          selectedBuilding
                            ? 'All amenities'
                            : 'Select a building first'
                        }
                        disabled={!selectedBuilding}
                        onChange={setAmenityFilter}
                      />
                      <CustomSelect
                        label="Status"
                        value={statusFilter}
                        options={statusOptions}
                        placeholder="All statuses"
                        onChange={setStatusFilter}
                      />

                      <div className="flex w-full flex-col gap-1 sm:w-64">
                        <label className="pl-0.5 text-[9px] font-bold uppercase tracking-wider text-slate-500">
                          Search resident
                        </label>
                        <div className="relative flex items-center">
                          <input
                            type="text"
                            value={searchTerm}
                            onChange={(event) => setSearchTerm(event.target.value)}
                            placeholder="Name or username..."
                            className="w-full rounded-lg border border-slate-200/60 bg-white/80 px-3 py-1.5 text-xs font-semibold text-slate-700 outline-none transition-all focus:ring-2 focus:ring-blue-500/20"
                          />
                          <Search
                            size={14}
                            className="pointer-events-none absolute right-2.5 text-slate-400"
                          />
                        </div>
                      </div>
                    </div>

                    {visibleAmenities.length === 0 ? (
                      <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-white/40 p-10 text-center">
                        <p className="text-sm font-medium text-slate-600">
                          No amenities match the selected filters.
                        </p>
                      </div>
                    ) : (
                      <div className="mt-6 flex flex-col gap-3">
                        {visibleAmenities.map((amenity) => (
                          <AmenityReportCard
                            key={amenity.amenity_id}
                            amenity={amenity}
                            details={filterDetails(amenity.reservation_details)}
                            expanded={expandedAmenityId === amenity.amenity_id}
                            onToggle={() =>
                              setExpandedAmenityId(
                                expandedAmenityId === amenity.amenity_id
                                  ? null
                                  : amenity.amenity_id
                              )
                            }
                            markingId={markingId}
                            onMarkAttended={markAttended}
                          />
                        ))}
                      </div>
                    )}
                  </>
                )}
              </>
            )}
          </>
        )}

        {activeTab === 'sessions' && (
          <>
            {isLoadingSessions && renderLoading()}

            {!isLoadingSessions &&
              sessionsError &&
              renderError(sessionsError, refetchSessions)}

            {!isLoadingSessions && !sessionsError && (
              <>
                <div className="mt-6 flex flex-wrap items-end gap-3">
                  <CustomSelect
                    label="Status"
                    value={sessionStatusFilter}
                    options={sessionStatusOptions}
                    placeholder="All statuses"
                    onChange={setSessionStatusFilter}
                  />
                </div>

                {filteredSessions.length === 0 ? (
                  <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-white/40 p-10 text-center">
                    <p className="text-sm font-medium text-slate-600">
                      No sessions match the selected filters.
                    </p>
                  </div>
                ) : (
                  <div className="mt-6 flex flex-col gap-3">
                    {filteredSessions.map((session) => (
                      <ManagerSessionRow key={session.id} session={session} />
                    ))}
                  </div>
                )}
              </>
            )}
          </>
        )}
      </div>
    </div>
  )
}
