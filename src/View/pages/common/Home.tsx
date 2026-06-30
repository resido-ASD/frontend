import UserProfileCard from '@/View/components/feature/UserProfileCard';
import { useAuth } from "@/View/hooks/useAuth.ts";

export function Home() {
    const { user } = useAuth()


    if (!user) {
        return (
            <div className="p-6 md:p-8 pl-6 md:pl-40">
                <p className="text-sm text-slate-500 animate-pulse">Loading dashboard...</p>
            </div>
        )
    }
    return (
        <div className="p-6 md:p-8 pl-6 md:pl-48 flex flex-col gap-6">
            <div className="w-full flex justify-start">
                <UserProfileCard user={user} />
            </div>
        </div>
    );
}