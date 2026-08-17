import { useState } from 'react'
import { createPortal } from 'react-dom'
import { X, Wallet, Loader2, CheckCircle2 } from 'lucide-react'
import { CreditPersonalWalletUseCase } from '@/Application/UseCases/CreditPersonalWalletUseCase'
import { CreditBuildingWalletUseCase } from '@/Application/UseCases/CreditBuildingWalletUseCase'
import { financialService } from '@/Infrastructure/Services/FinancialService'
import { formatBudget } from '@/utils/formatters'

const creditPersonalUseCase = new CreditPersonalWalletUseCase(financialService)
const creditBuildingUseCase = new CreditBuildingWalletUseCase(financialService)

interface WalletTopUpModalProps {
  isOpen: boolean
  variant: 'personal' | 'building'
  buildingId?: number
  currentBalance: number
  onClose: () => void
  onSuccess: () => void
}

export const WalletTopUpModal: React.FC<WalletTopUpModalProps> = ({
  isOpen,
  variant,
  buildingId,
  currentBalance,
  onClose,
  onSuccess,
}) => {
  const [amount, setAmount] = useState('')
  const [description, setDescription] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const [newBalance, setNewBalance] = useState<number | null>(null)

  if (!isOpen) return null

  const title = variant === 'personal' ? 'Top Up Personal Wallet' : 'Top Up Building Wallet'
  const subtitle = variant === 'personal'
    ? 'Add funds to your personal wallet'
    : 'Add funds to the building wallet'

  const handleSubmit = async () => {
    const parsedAmount = parseFloat(amount)

    if (!parsedAmount || parsedAmount <= 0) {
      setError('Please enter a valid amount greater than zero.')
      return
    }

    setIsSubmitting(true)
    setError(null)

    try {
      let balance: number

      if (variant === 'personal') {
        balance = await creditPersonalUseCase.execute(parsedAmount, description || undefined)
      } else {
        if (!buildingId) {
          setError('Building ID is missing.')
          setIsSubmitting(false)
          return
        }
        balance = await creditBuildingUseCase.execute(buildingId, parsedAmount, description || undefined)
      }

      setNewBalance(balance)
      setSuccess(true)
      onSuccess()
    } catch (err: unknown) {
      const apiError = err as { response?: { data?: { detail?: string } } }
      setError(apiError.response?.data?.detail || 'Something went wrong. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleClose = () => {
    setAmount('')
    setDescription('')
    setError(null)
    setSuccess(false)
    setNewBalance(null)
    onClose()
  }

  const modalContent = (
    <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md animate-in fade-in duration-200">
      <div className="w-full max-w-sm bg-white/50 backdrop-blur-xl rounded-3xl p-6 shadow-3d border border-white/60 relative">
        <button
          type="button"
          onClick={handleClose}
          disabled={isSubmitting}
          className="absolute top-5 right-5 text-slate-400 hover:text-slate-600 transition-colors disabled:opacity-50"
        >
          <X size={20} />
        </button>

        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-10 h-10 rounded-2xl bg-emerald-500/10 text-emerald-600 mb-2">
            <Wallet size={20} />
          </div>
          <h2 className="text-xl font-bold text-slate-800">{title}</h2>
          <p className="text-xs text-slate-500 mt-1">{subtitle}</p>
        </div>

        {!success && (
          <div className="space-y-3">
            <div className="p-3.5 rounded-2xl bg-white/60 border border-white/50 shadow-xs">
              <div className="text-xs font-semibold text-slate-500 mb-1">Current balance</div>
              <div className="text-base font-bold text-slate-800">
                {formatBudget(currentBalance)}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1">
                Amount *
              </label>
              <input
                type="number"
                min="0.01"
                step="0.01"
                value={amount}
                onChange={(e) => {
                  setAmount(e.target.value)
                  setError(null)
                }}
                placeholder="0.00"
                disabled={isSubmitting}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white/60 border border-white/50 shadow-xs text-sm font-semibold text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 disabled:opacity-50"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1">
                Description (optional)
              </label>
              <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="e.g. Monthly top-up"
                maxLength={255}
                disabled={isSubmitting}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white/60 border border-white/50 shadow-xs text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 disabled:opacity-50"
              />
            </div>

            {error && (
              <div className="p-3.5 rounded-2xl bg-red-50/80 border border-red-200 text-red-600 text-xs">
                {error}
              </div>
            )}
          </div>
        )}

        {success && (
          <div className="space-y-3">
            <div className="flex flex-col items-center gap-2 py-4">
              <CheckCircle2 size={32} className="text-emerald-600" />
              <p className="text-sm font-semibold text-slate-800">Top-up successful!</p>
            </div>
            <div className="p-3.5 rounded-2xl bg-white/60 border border-white/50 shadow-xs">
              <div className="text-xs font-semibold text-slate-500 mb-1">New balance</div>
              <div className="text-base font-bold text-emerald-600">
                {formatBudget(newBalance)}
              </div>
            </div>
          </div>
        )}

        <div className="pt-6 flex items-center gap-2">
          <button
            type="button"
            onClick={handleClose}
            disabled={isSubmitting}
            className="w-1/3 py-2.5 rounded-xl text-xs font-semibold text-slate-600 hover:bg-white/40 transition-all disabled:opacity-50"
          >
            {success ? 'Close' : 'Cancel'}
          </button>
          {!success && (
            <button
              type="button"
              onClick={handleSubmit}
              disabled={isSubmitting || !amount}
              className="w-2/3 flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-emerald-600 text-white font-semibold text-xs transition-all hover:scale-[1.02] active:scale-[0.98] shadow-3d disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
            >
              {isSubmitting ? (
                <>
                  <Loader2 size={14} className="animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <Wallet size={14} />
                  Confirm Top-up
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  )

  return createPortal(modalContent, document.body)
}
