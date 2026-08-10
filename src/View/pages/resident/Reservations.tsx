import { useState } from 'react'
import { CalendarCheck, ListChecks } from 'lucide-react'
import { useAmenityAvailability } from '@/View/hooks/useAmenityAvailability'
import { useReservations } from '@/View/hooks/useReservations'
import { useCreateReservation } from '@/View/hooks/useCreateReservation'
import { AmenitySessionCard } from '@/View/components/feature/reservation/AmenitySessionCard'
import { ReservationRow } from '@/View/components/feature/reservation/ReservationRow'

type ReservationTab = 'available' | 'mine'

export function ResidentReservations() {
  const [activeTab, setActiveTab] = useState<ReservationTab>('available')

  const {
    sessions,
    isLoading: isLoadingSessions,
    error: sessionsError,
    refetch: refetchSessions,
  } = useAmenityAvailability()

  const {
    reservations,
    isLoading: isLoadingReservations,
    error: reservationsError,
    refetch: refetchReservations,
    cancelReservation,
    cancellingId,
    cancelError,
  } = useReservations()

  const {
    book,
    bookingSessionId,
    error: bookError,
    successMessage,
  } = useCreateReservation()

  const handleBook = async (sessionId: number) => {
    const reservation = await book(sessionId)

    if (reservation) {
      void refetchSessions()
      void refetchReservations()
    }
  }

  const handleCancel = async (reservationId: number) => {
    await cancelReservation(reservationId)
    void refetchSessions()
  }

  return (
    <div className="px-4 md:px-6 pb-28 md:pb-6 md:ml-24 pt-2 md:py-8">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-800 mb-6">
          Amenity reservations
        </h1>

        <div className="flex gap-2 mb-6">
          <button
            type="button"
            onClick={() => setActiveTab('available')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              activeTab === 'available'
                ? 'bg-resident-main text-white shadow-3d'
                : 'bg-white/40 text-slate-600 border border-white/50'
            }`}
          >
            <CalendarCheck size={16} />
            Available sessions
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('mine')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              activeTab === 'mine'
                ? 'bg-resident-main text-white shadow-3d'
                : 'bg-white/40 text-slate-600 border border-white/50'
            }`}
          >
            <ListChecks size={16} />
            My reservations
          </button>
        </div>

        {activeTab === 'available' && (
          <>
            {successMessage && (
              <div className="mb-4 rounded-xl bg-green-100 text-green-700 text-sm px-3 py-2">
                {successMessage}
              </div>
            )}

            {bookError && (
              <div className="mb-4 rounded-xl bg-red-100 text-red-700 text-sm px-3 py-2">
                {bookError}
              </div>
            )}

            {isLoadingSessions && (
              <div className="flex flex-col gap-4">
                {[1, 2, 3].map((item) => (
                  <div
                    key={item}
                    className="h-32 animate-pulse rounded-2xl border border-white/50 bg-white/40"
                  />
                ))}
              </div>
            )}

            {!isLoadingSessions && sessionsError && (
              <div className="rounded-2xl border border-red-200 bg-red-50 p-5 text-center">
                <p className="mb-3 text-sm text-red-700">{sessionsError}</p>

                <button
                  type="button"
                  onClick={() => void refetchSessions()}
                  className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-700"
                >
                  Try again
                </button>
              </div>
            )}

            {!isLoadingSessions &&
              !sessionsError &&
              sessions.length === 0 && (
                <div className="rounded-2xl border border-dashed border-slate-300 bg-white/40 p-8 text-center">
                  <p className="text-sm font-medium text-slate-600">
                    No amenity sessions are available for booking right now.
                  </p>
                </div>
              )}

            {!isLoadingSessions && !sessionsError && sessions.length > 0 && (
              <div className="flex flex-col gap-3">
                {sessions.map((session) => (
                  <AmenitySessionCard
                    key={session.id}
                    session={session}
                    isBooking={bookingSessionId === session.id}
                    onBook={handleBook}
                  />
                ))}
              </div>
            )}
          </>
        )}

        {activeTab === 'mine' && (
          <>
            {cancelError && (
              <div className="mb-4 rounded-xl bg-red-100 text-red-700 text-sm px-3 py-2">
                {cancelError}
              </div>
            )}

            {isLoadingReservations && (
              <div className="flex flex-col gap-4">
                {[1, 2].map((item) => (
                  <div
                    key={item}
                    className="h-20 animate-pulse rounded-2xl border border-white/50 bg-white/40"
                  />
                ))}
              </div>
            )}

            {!isLoadingReservations && reservationsError && (
              <div className="rounded-2xl border border-red-200 bg-red-50 p-5 text-center">
                <p className="mb-3 text-sm text-red-700">
                  {reservationsError}
                </p>

                <button
                  type="button"
                  onClick={() => void refetchReservations()}
                  className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-700"
                >
                  Try again
                </button>
              </div>
            )}

            {!isLoadingReservations &&
              !reservationsError &&
              reservations.length === 0 && (
                <div className="rounded-2xl border border-dashed border-slate-300 bg-white/40 p-8 text-center">
                  <p className="text-sm font-medium text-slate-600">
                    You have no reservations yet.
                  </p>
                </div>
              )}

            {!isLoadingReservations &&
              !reservationsError &&
              reservations.length > 0 && (
                <div className="flex flex-col gap-3">
                  {reservations.map((reservation) => (
                    <ReservationRow
                      key={reservation.id}
                      reservation={reservation}
                      isCancelling={cancellingId === reservation.id}
                      onCancel={handleCancel}
                    />
                  ))}
                </div>
              )}
          </>
        )}
      </div>
    </div>
  )
}