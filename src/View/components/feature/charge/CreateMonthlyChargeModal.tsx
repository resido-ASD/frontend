import { useState } from 'react'
import { createPortal } from 'react-dom'
import { X, Receipt, Loader2, CheckCircle2 } from 'lucide-react'

interface UnitOption {
  id: number
  unitNumber: string
}

interface CreateMonthlyChargeModalProps {
  isOpen: boolean
  units: UnitOption[]
  onClose: () => void
  onSubmit: (data: { amount: number; title: string; unitIds?: number[] }) => Promise<void>
}

export const CreateMonthlyChargeModal: React.FC<CreateMonthlyChargeModalProps> = ({
  isOpen,
  units,
  onClose,
  onSubmit,
}) => {
  const [amount, setAmount] = useState('')
  const [title, setTitle] = useState('')
  const [selectedUnitIds, setSelectedUnitIds] = useState<number[]>([])
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  if (!isOpen) return null

  const allSelected = selectedUnitIds.length === 0 || selectedUnitIds.length === units.length

  const toggleAll = () => {
    setSelectedUnitIds((prev) => (prev.length === units.length ? [] : units.map((u) => u.id)))
  }

  const handleSubmit = async () => {
    const parsedAmount = parseFloat(amount)
    if (!parsedAmount || parsedAmount <= 0) {
      setError('Enter a valid amount greater than zero.')
      return
    }
    if (!title.trim()) {
      setError('Title is required.')
      return
    }

    setIsSubmitting(true)
    setError(null)
    try {
      const unitIds = allSelected ? undefined : selectedUnitIds
      await onSubmit({ amount: parsedAmount, title: title.trim(), unitIds })
      setSuccess(true)
    } catch {
      setError('Failed to create charge. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleClose = () => {
    setAmount('')
    setTitle('')
    setSelectedUnitIds([])
    setError(null)
    setSuccess(false)
    onClose()
  }

  const modalContent = (
    <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md animate-in fade-in duration-200">
      <div className="w-full max-w-sm bg-white/50 backdrop-blur-xl rounded-3xl p-6 shadow-3d border border-white/60 relative max-h-[85vh] overflow-y-auto">
        <button
          type="button"
          onClick={handleClose}
          disabled={isSubmitting}
          className="absolute top-5 right-5 text-slate-400 hover:text-slate-600 transition-colors disabled:opacity-50"
        >
          <X size={20} />
        </button>

        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-10 h-10 rounded-2xl bg-cyan-500/10 text-cyan-600 mb-2">
            <Receipt size={20} />
          </div>
          <h2 className="text-xl font-bold text-slate-800">Define Monthly Charge</h2>
          <p className="text-xs text-slate-500 mt-1">Create a charge for selected units</p>
        </div>

        {!success && (
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1">Title *</label>
              <input
                type="text"
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value)
                  setError(null)
                }}
                placeholder="e.g. Monthly maintenance"
                maxLength={200}
                disabled={isSubmitting}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white/60 border border-white/50 shadow-xs text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/40 disabled:opacity-50"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1">Amount *</label>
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
                className="w-full px-3.5 py-2.5 rounded-xl bg-white/60 border border-white/50 shadow-xs text-sm font-semibold text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/40 disabled:opacity-50"
              />
            </div>

            {units.length > 0 && (
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-semibold text-slate-500">Units</label>
                  <button
                    type="button"
                    onClick={toggleAll}
                    disabled={isSubmitting}
                    className="text-[10px] font-medium text-cyan-600 hover:text-cyan-700 disabled:opacity-50"
                  >
                    {allSelected ? 'Deselect all' : 'Select all'}
                  </button>
                </div>
                <div className="space-y-1.5 max-h-40 overflow-y-auto rounded-xl bg-white/40 border border-white/50 p-2">
                  {units.map((unit) => {
                    const checked = selectedUnitIds.includes(unit.id) || allSelected
                    return (
                      <label
                        key={unit.id}
                        className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-white/60 cursor-pointer transition-colors"
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => {
                            setSelectedUnitIds((prev) =>
                              prev.includes(unit.id)
                                ? prev.filter((uid) => uid !== unit.id)
                                : [...prev, unit.id]
                            )
                          }}
                          disabled={isSubmitting}
                          className="w-3.5 h-3.5 rounded border-slate-300 text-cyan-600 focus:ring-cyan-500/40"
                        />
                        <span className="text-xs font-medium text-slate-700">{unit.unitNumber}</span>
                      </label>
                    )
                  })}
                </div>
              </div>
            )}

            {error && (
              <div className="p-3.5 rounded-2xl bg-red-50/80 border border-red-200 text-red-600 text-xs">
                {error}
              </div>
            )}
          </div>
        )}

        {success && (
          <div className="flex flex-col items-center gap-2 py-4">
            <CheckCircle2 size={32} className="text-emerald-600" />
            <p className="text-sm font-semibold text-slate-800">Charge created successfully!</p>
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
              disabled={isSubmitting || !amount || !title.trim()}
              className="w-2/3 flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-slate-800 text-white font-semibold text-xs transition-all hover:scale-[1.02] active:scale-[0.98] shadow-3d disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
            >
              {isSubmitting ? (
                <>
                  <Loader2 size={14} className="animate-spin" />
                  Creating...
                </>
              ) : (
                <>
                  <Receipt size={14} />
                  Create Charge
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
