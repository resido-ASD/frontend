import {Clock} from 'lucide-react'
import {useAuth} from '@/View/hooks/useAuth'

export function WaitingApproval() {
    const {logout} = useAuth()

    return (
        <div className="flex items-center justify-center min-h-[60vh]">
            <div className="bg-white/40 backdrop-blur-md rounded-3xl p-10 shadow-3d border border-white/50 max-w-md text-center">
                <div className="flex justify-center mb-4">
                    <div className="w-16 h-16 rounded-full bg-amber-100 flex items-center justify-center">
                        <Clock size={32} className="text-amber-600"/>
                    </div>
                </div>
                <h1 className="text-xl font-bold text-slate-800 mb-2">Account Under Review</h1>
                <p className="text-sm text-slate-500 mb-6">
                    Your building manager account is pending approval by an administrator.
                    You will have full access once your account is reviewed.
                </p>
                <p className="text-xs text-slate-400 mb-6">
                    This usually takes 1-2 business days.
                </p>
                <button
                    onClick={() => logout()}
                    className="px-6 py-2.5 rounded-xl bg-slate-200 text-slate-700 font-medium text-sm transition-all hover:scale-105 active:scale-95"
                >
                    Sign Out
                </button>
            </div>
        </div>
    )
}
