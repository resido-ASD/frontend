import { RequestCard } from '@/View/components/feature/serviceRequest/RequestCard'
import UserProfileCard from '@/View/components/feature/UserProfileCard'
import { WalletCard } from '@/View/components/feature/WalletCard'
import { useAuth } from '@/View/hooks/useAuth'
import { useServiceRequests } from '@/View/hooks/useServiceRequests'

export function ManagerDashboard() {
  const { user } = useAuth()

  const {
    requests,
    isLoading,
    error,
    refetch,
  } = useServiceRequests()

  if (!user) {
    return (
      <div className="p-6 md:p-8 md:pl-48">
        <p className="text-sm text-slate-500">
          Loading user information...
        </p>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-6 p-6 pb-20 md:p-8 md:pb-8 md:pl-48">
      <div className="mx-auto w-full max-w-6xl">
        <h1 className="mb-6 text-3xl font-bold text-slate-800">
          Manager dashboard
        </h1>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <aside className="lg:col-span-1">
            <UserProfileCard user={user} />
            <div className="mt-4">
              <WalletCard role={user.role} />
            </div>
          </aside>

          <section
            className="lg:col-span-2"
            aria-labelledby="service-requests-title"
          >
            <div className="mb-4 flex items-start justify-between gap-4">
              <div>
                <h2
                  id="service-requests-title"
                  className="text-lg font-semibold text-slate-800"
                >
                  Service requests
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Requests related to your managed building
                </p>
              </div>

              {!isLoading && !error && (
                <span className="shrink-0 text-sm text-slate-500">
                  {requests.length}{' '}
                  {requests.length === 1 ? 'request' : 'requests'}
                </span>
              )}
            </div>

            {isLoading && (
              <div
                className="flex flex-col gap-4"
                aria-label="Loading service requests"
              >
                {[1, 2, 3].map((item) => (
                  <div
                    key={item}
                    className="h-36 animate-pulse rounded-2xl border border-white/50 bg-white/40"
                  />
                ))}
              </div>
            )}

            {!isLoading && error && (
              <div
                className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center"
                role="alert"
              >
                <p className="mb-4 text-sm text-red-700">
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
                  No service requests were found.
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  New requests related to your building will appear here.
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
          </section>
        </div>
      </div>
    </div>
  )
}