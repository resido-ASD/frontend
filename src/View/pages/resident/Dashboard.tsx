import { useAuth } from '@/View/hooks/useAuth'
import UserProfileCard from '@/View/components/feature/UserProfileCard'

export function ResidentDashboard() {
    const { user } = useAuth()

    if (!user) return <div>Loading...</div>

    return (
        <div className="p-6 md:p-8 pl-6 md:pl-48 flex flex-col lg:flex-row gap-6">
            <div className="w-full flex justify-start">
                <UserProfileCard user={user} />
            </div>
        </div>
    )
}
