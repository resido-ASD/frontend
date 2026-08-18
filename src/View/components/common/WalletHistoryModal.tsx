import { createPortal } from 'react-dom'
import { X, ArrowDownCircle, ArrowUpCircle, Loader2, History } from 'lucide-react'
import { useWalletTransactions } from '@/View/hooks/useWalletTransactions'
import { formatBudget } from '@/utils/formatters'
import { formatRequestDate } from '@/utils/formatters'

interface WalletHistoryModalProps {
  isOpen: boolean
  onClose: () => void
}

export const WalletHistoryModal: React.FC<WalletHistoryModalProps> = ({ isOpen, onClose }) => {
  const { transactions, isLoading, error } = useWalletTransactions(isOpen)

  if (!isOpen) return null

  const modalContent = (
    <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md animate-in fade-in duration-200">
      <div className="w-full max-w-sm bg-white/50 backdrop-blur-xl rounded-3xl p-6 shadow-3d border border-white/60 relative">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-slate-600 transition-colors"
        >
          <X size={20} />
        </button>

        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-10 h-10 rounded-2xl bg-manager-main/10 text-manager-main mb-2">
            <History size={20} />
          </div>
          <h2 className="text-xl font-bold text-slate-800">Wallet History</h2>
          <p className="text-xs text-slate-500 mt-1">Building wallet transactions</p>
        </div>

        {isLoading && (
          <div className="flex items-center justify-center gap-2 py-8 text-xs text-slate-500">
            <Loader2 size={16} className="animate-spin" />
            Loading transactions...
          </div>
        )}

        {!isLoading && error && (
          <div className="p-3.5 rounded-2xl bg-red-50/80 border border-red-200 text-red-600 text-xs">
            {error}
          </div>
        )}

        {!isLoading && !error && transactions.length === 0 && (
          <div className="py-8 text-center">
            <p className="text-xs text-slate-500">No transactions yet.</p>
          </div>
        )}

        {!isLoading && !error && transactions.length > 0 && (
          <div className="max-h-80 overflow-y-auto space-y-2">
            {transactions.map((tx) => {
              const isCredit = tx.transactionType === 'credit'
              return (
                <div
                  key={tx.id}
                  className="flex items-center gap-3 p-3 rounded-2xl bg-white/60 border border-white/50 shadow-xs"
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

        <div className="pt-4">
          <button
            type="button"
            onClick={onClose}
            className="w-full py-2.5 rounded-xl text-xs font-semibold text-slate-600 hover:bg-white/40 transition-all"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )

  return createPortal(modalContent, document.body)
}
