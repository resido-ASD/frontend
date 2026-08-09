import { Receipt } from 'lucide-react'
import { useCharges } from '@/View/hooks/useCharges'
import { ChargeItemRow } from '@/View/components/feature/charge/ChargeItemRow'
import { formatBudget } from '@/utils/formatters'

export function ResidentCharges() {
  const { charges, isLoading, error, refetch } = useCharges()
  const totalAmount = charges.reduce((sum, charge) => sum + charge.amount, 0)
  const formattedTotal = formatBudget(totalAmount) ?? '0'

  return (
    <div className="px-4 md:px-6 pb-28 md:pb-6 md:ml-24 pt-2 md:py-8">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold text-slate-800">Unit charges</h1>

          {!isLoading && !error && (
            <span className="text-sm text-slate-500">
              {charges.length} items
            </span>
          )}
        </div>

        {isLoading && (
          <div className="flex flex-col gap-4">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-24 animate-pulse rounded-2xl border border-white/50 bg-white/40"
              />
            ))}
          </div>
        )}

        {!isLoading && error && (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-5 text-center">
            <p className="mb-3 text-sm text-red-700">{error}</p>

            <button
              type="button"
              onClick={() => void refetch()}
              className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-700"
            >
              Try again
            </button>
          </div>
        )}

        {!isLoading && !error && charges.length === 0 && (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white/40 p-8 text-center">
            <p className="text-sm font-medium text-slate-600">
              No charges recorded for this billing cycle yet.
            </p>
          </div>
        )}

        {!isLoading && !error && charges.length > 0 && (
          <>
            <div className="flex items-center justify-between rounded-2xl border border-white/50 bg-white/40 backdrop-blur-md shadow-3d p-5 mb-4">
              <div className="flex items-center gap-2 text-slate-600">
                <Receipt size={18} className="text-slate-400" />
                <span className="text-sm font-medium">Total this cycle</span>
              </div>

              <span className="text-xl font-bold text-slate-800">
                {formattedTotal}
              </span>
            </div>

            <div className="flex flex-col gap-3">
              {charges.map((charge) => (
                <ChargeItemRow key={charge.id} charge={charge} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}