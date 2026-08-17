import { useState } from 'react'
import { Receipt, ArrowDownCircle, ArrowUpCircle, Wallet } from 'lucide-react'
import { useManagerCharges } from '@/View/hooks/useManagerCharges'
import { useWalletTransactions } from '@/View/hooks/useWalletTransactions'
import { useToast } from '@/View/hooks/useToast'
import { ChargeItemRow } from '@/View/components/feature/charge/ChargeItemRow'
import { ToastStack } from '@/View/components/common/Toast'
import { formatBudget, formatRequestDate } from '@/utils/formatters'

export function ManagerCharges() {
  const { charges, isLoading, isMarkingPaid, error, refetch, markPaid } = useManagerCharges()
  const { transactions, isLoading: isLoadingTx, error: txError } = useWalletTransactions()
  const { toasts, showToast, dismissToast } = useToast()
  const [markingId, setMarkingId] = useState<number | null>(null)

  const unpaidCharges = charges.filter((c) => c.status === 'unpaid')
  const paidCharges = charges.filter((c) => c.status === 'paid')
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

  return (
    <div className="px-4 md:px-6 pb-28 md:pb-6 md:ml-24 pt-2 md:py-8">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold text-slate-800">Building charges</h1>

          {!isLoading && !error && (
            <span className="text-sm text-slate-500">
              {charges.length} items · {unpaidCharges.length} unpaid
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
          </>
        )}

        {!isLoading && !error && (
          <div className="mt-8">
            <div className="flex items-center gap-2 mb-3">
              <Wallet size={16} className="text-slate-400" />
              <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wide">
                Wallet transactions
              </h2>
            </div>

            {isLoadingTx && (
              <div className="flex flex-col gap-3">
                {[1, 2].map((item) => (
                  <div
                    key={item}
                    className="h-16 animate-pulse rounded-2xl border border-white/50 bg-white/40"
                  />
                ))}
              </div>
            )}

            {!isLoadingTx && txError && (
              <p className="text-xs text-red-500">{txError}</p>
            )}

            {!isLoadingTx && !txError && transactions.length === 0 && (
              <p className="text-xs text-slate-400">No wallet transactions yet.</p>
            )}

            {!isLoadingTx && !txError && transactions.length > 0 && (
              <div className="flex flex-col gap-2">
                {transactions.map((tx) => {
                  const isCredit = tx.transactionType === 'credit'
                  return (
                    <div
                      key={tx.id}
                      className="flex items-center gap-3 p-3 rounded-2xl bg-white/40 backdrop-blur-md border border-white/50 shadow-xs"
                    >
                      <div
                        className={`flex items-center justify-center w-8 h-8 rounded-xl ${
                          isCredit ? 'bg-emerald-100 text-emerald-600' : 'bg-red-100 text-red-600'
                        }`}
                      >
                        {isCredit ? <ArrowDownCircle size={16} /> : <ArrowUpCircle size={16} />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold text-slate-800 truncate">
                          {tx.description || (isCredit ? 'Wallet top-up' : 'Settlement payment')}
                        </p>
                        <p className="text-[10px] text-slate-500">
                          {formatRequestDate(tx.createdAt)}
                        </p>
                      </div>
                      <div className="text-right shrink-0">
                        <p
                          className={`text-xs font-bold tabular-nums ${
                            isCredit ? 'text-emerald-600' : 'text-red-600'
                          }`}
                        >
                          {isCredit ? '+' : '-'}{formatBudget(tx.amount)}
                        </p>
                        <p className="text-[10px] text-slate-400 tabular-nums">
                          {formatBudget(tx.balanceAfter)}
                        </p>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        )}
      </div>

      <ToastStack toasts={toasts} onDismiss={dismissToast} />
    </div>
  )
}
