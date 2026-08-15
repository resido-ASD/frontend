import { createPortal } from 'react-dom'
import { X, Wallet, CheckCircle2, AlertTriangle, Loader2 } from 'lucide-react'
import type { ServiceRequest } from '@/Domain/Entities/ServiceRequest'
import type { WorkReport } from '@/Domain/Entities/WorkReport'
import type { SettlementPreview } from '@/Domain/Entities/Settlement'
import { PaymentMethod, paymentMethodConfig } from '@/Domain/Enums/ServiceRequestEnums'
import { formatBudget } from '@/utils/formatters'

interface SettlementModalProps {
  isOpen: boolean
  request: ServiceRequest | null
  paymentMethod: string
  report: WorkReport | null
  isLoadingReport: boolean
  reportError: string | null
  preview: SettlementPreview | null
  isPreviewing: boolean
  previewError: string | null
  isSettling: boolean
  settleError: string | null
  onClose: () => void
  onConfirm: () => void
}

export const SettlementModal: React.FC<SettlementModalProps> = ({
  isOpen,
  request,
  paymentMethod,
  report,
  isLoadingReport,
  reportError,
  preview,
  isPreviewing,
  previewError,
  isSettling,
  settleError,
  onClose,
  onConfirm,
}) => {
  if (!isOpen || !request) return null

  const methodLabel = paymentMethodConfig[paymentMethod]?.label || paymentMethod
  const requiresUnit =
    paymentMethod === PaymentMethod.REQUESTER_CHARGE && !request.unit_id
  const insufficientWallet =
    paymentMethod === PaymentMethod.BUILDING_WALLET &&
    preview !== null &&
    !preview.canSettle

  const canConfirm =
    !isLoadingReport &&
    !reportError &&
    !isPreviewing &&
    !previewError &&
    !isSettling &&
    !requiresUnit &&
    !insufficientWallet &&
    preview !== null

  const modalContent = (
    <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md animate-in fade-in duration-200">
      <div className="w-full max-w-sm bg-white/50 backdrop-blur-xl rounded-3xl p-6 shadow-3d border border-white/60 relative">
        <button
          type="button"
          onClick={onClose}
          disabled={isSettling}
          className="absolute top-5 right-5 text-slate-400 hover:text-slate-600 transition-colors disabled:opacity-50"
        >
          <X size={20} />
        </button>

        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-10 h-10 rounded-2xl bg-manager-main/10 text-manager-main mb-2">
            <Wallet size={20} />
          </div>
          <h2 className="text-xl font-bold text-slate-800">Settle Service Request</h2>
          <p className="text-xs text-slate-500 mt-1">{methodLabel}</p>
        </div>

        {isLoadingReport && (
          <div className="flex items-center justify-center gap-2 py-6 text-xs text-slate-500">
            <Loader2 size={16} className="animate-spin" />
            Loading worker report...
          </div>
        )}

        {!isLoadingReport && reportError && (
          <div className="p-3.5 rounded-2xl bg-red-50/80 border border-red-200 text-red-600 text-xs">
            {reportError}
          </div>
        )}

        {!isLoadingReport && !reportError && report && (
          <div className="space-y-3">
            <div className="p-3.5 rounded-2xl bg-white/60 border border-white/50 shadow-xs">
              <div className="text-xs font-semibold text-slate-500 mb-1">Amount to settle</div>
              <div className="text-base font-bold text-slate-800">
                {formatBudget(report.amount)}
              </div>
            </div>

            {requiresUnit && (
              <div className="p-3 rounded-2xl bg-amber-50/80 border border-amber-200 text-amber-700 text-xs flex items-start gap-2">
                <AlertTriangle size={15} className="shrink-0 mt-0.5" />
                <span>
                  This request is not linked to a unit, so it cannot be charged to a
                  requesting unit. Choose a different payment method.
                </span>
              </div>
            )}

            {!requiresUnit && isPreviewing && (
              <div className="flex items-center justify-center gap-2 py-4 text-xs text-slate-500">
                <Loader2 size={16} className="animate-spin" />
                Calculating allocation...
              </div>
            )}

            {!requiresUnit && !isPreviewing && previewError && (
              <div className="p-3.5 rounded-2xl bg-red-50/80 border border-red-200 text-red-600 text-xs">
                {previewError}
              </div>
            )}

            {!requiresUnit && !isPreviewing && preview && (
              <>
                {preview.billingPeriodLabel && (
                  <div className="text-[11px] text-slate-500">
                    Will be added to the{' '}
                    <span className="font-semibold text-slate-700">
                      {preview.billingPeriodLabel}
                    </span>{' '}
                    billing period.
                  </div>
                )}

                {paymentMethod === PaymentMethod.BUILDING_WALLET ? (
                  <div className="p-3.5 rounded-2xl bg-white/60 border border-white/50 shadow-xs space-y-1.5">
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-500">Current wallet balance</span>
                      <span className="font-semibold text-slate-800">
                        {formatBudget(preview.walletBalance)}
                      </span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-500">Balance after settlement</span>
                      <span
                        className={`font-semibold ${
                          preview.canSettle ? 'text-slate-800' : 'text-red-600'
                        }`}
                      >
                        {formatBudget(preview.walletBalanceAfter)}
                      </span>
                    </div>
                    {insufficientWallet && (
                      <div className="pt-1 flex items-start gap-2 text-red-600">
                        <AlertTriangle size={14} className="shrink-0 mt-0.5" />
                        <span className="text-xs">
                          The building wallet balance is insufficient for this settlement.
                        </span>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="rounded-2xl bg-white/60 border border-white/50 shadow-xs overflow-hidden">
                    <div className="px-3.5 py-2 text-[10px] font-bold text-slate-500 uppercase tracking-wider border-b border-white/40">
                      Cost allocation
                    </div>
                    <div className="max-h-40 overflow-y-auto divide-y divide-white/40">
                      {preview.allocations.map((allocation) => (
                        <div
                          key={allocation.unitId}
                          className="flex justify-between px-3.5 py-2 text-xs"
                        >
                          <span className="text-slate-600">Unit {allocation.unitNumber}</span>
                          <span className="font-semibold text-slate-800">
                            {formatBudget(allocation.amount)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}

            {settleError && (
              <div className="p-3.5 rounded-2xl bg-red-50/80 border border-red-200 text-red-600 text-xs">
                {settleError}
              </div>
            )}
          </div>
        )}

        <div className="pt-6 flex items-center gap-2">
          <button
            type="button"
            onClick={onClose}
            disabled={isSettling}
            className="w-1/3 py-2.5 rounded-xl text-xs font-semibold text-slate-600 hover:bg-white/40 transition-all disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={!canConfirm}
            className="w-2/3 flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-slate-800 text-white font-semibold text-xs transition-all hover:scale-[1.02] active:scale-[0.98] shadow-3d disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
          >
            {isSettling ? (
              <>
                <Loader2 size={14} className="animate-spin" />
                Settling...
              </>
            ) : (
              <>
                <CheckCircle2 size={14} />
                Confirm Settlement
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  )

  return createPortal(modalContent, document.body)
}