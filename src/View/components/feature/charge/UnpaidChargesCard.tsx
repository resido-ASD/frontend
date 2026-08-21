import { useNavigate } from 'react-router-dom'
import { Receipt } from 'lucide-react'
import { useUnpaidChargesStore } from '@/stores/unpaidCharges'

export function UnpaidChargesCard() {
  const navigate = useNavigate()
  const count = useUnpaidChargesStore((s) => s.count)

  if (count === 0) return null

  return (
    <button
      type="button"
      onClick={() => navigate('/charges')}
      className="mt-4 w-full max-w-sm rounded-2xl border border-red-200 bg-red-50/60 backdrop-blur-sm shadow-3d p-5 text-left transition-all hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
    >
      <div className="flex items-center gap-3">
        <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-red-100 text-red-600">
          <Receipt size={17} strokeWidth={2} />
        </span>
        <div>
          <p className="text-sm font-bold text-red-700">
            {count} unpaid charge{count !== 1 ? 's' : ''}
          </p>
          <p className="text-[10px] text-red-500 font-medium">Tap to view and pay</p>
        </div>
      </div>
    </button>
  )
}
