import { RequestCard } from '@/View/components/feature/serviceRequest/RequestCard'
import UserProfileCard from '@/View/components/feature/UserProfileCard'
import { WalletCard } from '@/View/components/feature/WalletCard'
import { UnpaidChargesCard } from '@/View/components/feature/charge/UnpaidChargesCard'
import { useAuth } from '@/View/hooks/useAuth'
import { useServiceRequests } from '@/View/hooks/useServiceRequests'

export function ResidentDashboard() {
  const { user } = useAuth()

  const {
    requests,
    isLoading,
    error,
    refetch,
  } = useServiceRequests()

  return (
    <div className="px-6 pb-20 md:pb-6 md:ml-24 py-8">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold mb-2 text-slate-800">
          Dashboard
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-1">
            {user && (
              <>
                <UserProfileCard user={user} />
                <div className="mt-4">
                  <WalletCard role={user.role} variant="personal" />
                </div>
                <UnpaidChargesCard />
              </>
            )}
          </div>

          <div className="md:col-span-2">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-slate-800">
                Recent requests
              </h2>

              {!isLoading && !error && (
                <span className="text-sm text-slate-500">
                  {requests.length} requests
                </span>
              )}
            </div>

            {isLoading && (
              <div className="flex flex-col gap-4">
                {[1, 2, 3].map((item) => (
                  <div
                    key={item}
                    className="h-36 animate-pulse rounded-2xl border border-white/50 bg-white/40"
                  />
                ))}
              </div>
            )}

            {!isLoading && error && (
              <div className="rounded-2xl border border-red-200 bg-red-50 p-5 text-center">
                <p className="mb-3 text-sm text-red-700">
                  {error}
                </p>

                <button
                  type="button"
                  onClick={() => void refetch()}
                  className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-700"
                >
                  Try again
                </button>
              </div>
            )}

            {!isLoading && !error && requests.length === 0 && (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white/40 p-8 text-center">
                <p className="text-sm font-medium text-slate-600">
                  You have not submitted any service requests yet.
                </p>
              </div>
            )}

            {!isLoading && !error && requests.length > 0 && (
              <div className="flex flex-col gap-4">
                {requests.map((request) => (
                  <RequestCard
                    key={request.id}
                    request={request}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}