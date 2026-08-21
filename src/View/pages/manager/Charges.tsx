import { useMemo, useState } from 'react'
import { Receipt, Plus } from 'lucide-react'
import { useManagerCharges } from '@/View/hooks/useManagerCharges'
import { useCreateMonthlyCharge } from '@/View/hooks/useCreateMonthlyCharge'
import { useToast } from '@/View/hooks/useToast'
import { ChargeItemRow } from '@/View/components/feature/charge/ChargeItemRow'
import { CreateMonthlyChargeModal } from '@/View/components/feature/charge/CreateMonthlyChargeModal'
import { ToastStack } from '@/View/components/common/Toast'
import { formatBudget } from '@/utils/formatters'

export function ManagerCharges() {
  const { charges, buildingName, isLoading, isMarkingPaid, error, refetch, markPaid } = useManagerCharges()
  const { create } = useCreateMonthlyCharge(buildingName)
  const { toasts, showToast, dismissToast } = useToast()
  const [markingId, setMarkingId] = useState<number | null>(null)
  const [showCreateModal, setShowCreateModal] = useState(false)

  const units = useMemo(() => {
    const seen = new Map<number, string>()
    for (const c of charges) {
      if (!seen.has(c.unit_id)) seen.set(c.unit_id, c.unit_number)
    }
    return [...seen.entries()].map(([id, unitNumber]) => ({ id, unitNumber, floorNumber: 0 }))
  }, [charges])

  const unpaidCharges = charges.filter((c) => c.status === 'unpaid' && c.payment_method !== 'monthly_charge')
  const paidCharges = charges.filter((c) => c.status === 'paid' && c.payment_method !== 'monthly_charge')
  const monthlyCharges = charges.filter((c) => c.payment_method === 'monthly_charge')
  const totalUnpaid = unpaidCharges.reduce((sum, c) => sum + c.amount, 0)
  const formattedTotalUnpaid = formatBudget(totalUnpaid) ?? '0'

  const handleMarkPaid = async (chargeId: number) => {
    setMarkingId(chargeId)
    try {
      await markPaid(chargeId)
      showToast('success', 'Charge marked as paid.')
    } catch {
      showToast('error', 'Failed to mark charge as paid.')
    } finally {
      setMarkingId(null)
    }
  }

  const handleCreateCharge = async (data: { amount: number; title: string; unitIds?: number[] }) => {
    await create({ amount: data.amount, title: data.title, unit_ids: data.unitIds })
    showToast('success', 'Monthly charge created.')
    setShowCreateModal(false)
    await refetch()
  }

  return (
    <div className="px-4 md:px-6 pb-28 md:pb-6 md:ml-24 pt-2 md:py-8">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold text-slate-800">Building charges</h1>

          {!isLoading && !error && (
            <div className="flex items-center gap-3">
              <span className="text-sm text-slate-500">
                {charges.length} items · {unpaidCharges.length} unpaid
              </span>
              <button
                type="button"
                onClick={() => setShowCreateModal(true)}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-slate-800 rounded-lg hover:bg-slate-700 active:scale-95 transition-all"
              >
                <Plus size={14} />
                Define Charge
              </button>
            </div>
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
              No charges recorded for this building yet.
            </p>
          </div>
        )}

        {!isLoading && !error && charges.length > 0 && (
          <>
            <div className="flex items-center justify-between rounded-2xl border border-white/50 bg-white/40 backdrop-blur-md shadow-3d p-5 mb-4">
              <div className="flex items-center gap-2 text-slate-600">
                <Receipt size={18} className="text-slate-400" />
                <span className="text-sm font-medium">Total unpaid</span>
              </div>

              <span className="text-xl font-bold text-slate-800">
                {formattedTotalUnpaid}
              </span>
            </div>

            {unpaidCharges.length > 0 && (
              <div className="mb-6">
                <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-3">
                  Unpaid
                </h2>
                <div className="flex flex-col gap-3">
                  {unpaidCharges.map((charge) => (
                    <ChargeItemRow
                      key={charge.id}
                      charge={charge}
                      showUnit
                      onPay={handleMarkPaid}
                      isPaying={isMarkingPaid && markingId === charge.id}
                      actionLabel="Mark as Paid"
                      actionLoadingLabel="Marking..."
                    />
                  ))}
                </div>
              </div>
            )}

            {paidCharges.length > 0 && (
              <div>
                <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-3">
                  Paid
                </h2>
                <div className="flex flex-col gap-3">
                  {paidCharges.map((charge) => (
                    <ChargeItemRow
                      key={charge.id}
                      charge={charge}
                      showUnit
                    />
                  ))}
                </div>
              </div>
            )}

            {monthlyCharges.length > 0 && (
              <div className="mt-6">
                <div className="flex items-center gap-2 mb-3">
                  <Receipt size={14} className="text-cyan-500" />
                  <h2 className="text-sm font-semibold text-cyan-600 uppercase tracking-wide">
                    Monthly Charges
                  </h2>
                  <span className="text-[10px] font-medium text-cyan-600 bg-cyan-100 px-1.5 py-0.5 rounded-full">
                    {monthlyCharges.length}
                  </span>
                </div>
                <div className="flex flex-col gap-3">
                  {monthlyCharges.map((charge) => (
                    <ChargeItemRow
                      key={charge.id}
                      charge={charge}
                      showUnit
                      onPay={handleMarkPaid}
                      isPaying={isMarkingPaid && markingId === charge.id}
                      actionLabel="Mark as Paid"
                      actionLoadingLabel="Marking..."
                    />
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>

      <ToastStack toasts={toasts} onDismiss={dismissToast} />
      <CreateMonthlyChargeModal
        isOpen={showCreateModal}
        units={units}
        onClose={() => setShowCreateModal(false)}
        onSubmit={handleCreateCharge}
      />
    </div>
  )
}
