import { RequestCard } from '@/View/components/feature/serviceRequest/RequestCard'
import UserProfileCard from '@/View/components/feature/UserProfileCard'
import { mockRequests } from '@/Domain/Constants/mockRequests'
import { useAuth } from '@/View/hooks/useAuth'

export function ResidentDashboard() {
  const { user } = useAuth()

  return (
    <div className="px-6 pb-20 md:pb-6 md:ml-24 py-8">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold mb-2 text-slate-800">Dashboard</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-1">
            {user && <UserProfileCard user={user} />}
          </div>

          <div className="md:col-span-2">
            <h2 className="text-lg font-semibold text-slate-800 mb-4">
              Recent requests
            </h2>
            <div className="flex flex-col gap-4">
              {mockRequests.map((request) => (
                <RequestCard key={request.id} request={request} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}