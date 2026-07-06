import { useServiceRequests } from '@/View/hooks/useServiceRequests'
import { useWorkers } from '@/View/hooks/useWorkers'
import { ManagerRequestsList } from '@/View/components/feature/serviceRequest/ManagerRequestsList'

export function ManagerServices() {
    const { requests, isLoading: isLoadingRequests, error, refetch } = useServiceRequests()
    const { workers, isLoadingWorkers } = useWorkers()

    if (isLoadingRequests || isLoadingWorkers) {
        return (
            <div className="flex justify-center items-center h-64">
                <p className="text-slate-500 animate-pulse">Loading data...</p>
            </div>
        )
    }

    if (error) {
        return (
            <div className="p-4 bg-red-50 text-red-700 rounded-xl m-4">
                <p>Error loading requests: {error}</p>
            </div>
        )
    }

    const formattedWorkers = workers.map(w => ({
        id: w.id,
        name: w.username
    }))

    return (
        <div className="container mx-auto py-6 max-w-5xl">
            <ManagerRequestsList
                requests={requests}
                workers={formattedWorkers}
                onRefresh={refetch}
            />
        </div>
    )
}