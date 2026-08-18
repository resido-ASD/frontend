import React from 'react'
import { Calendar, Receipt, Building2, CreditCard, CheckCircle } from 'lucide-react'
import type { ChargeItemRowProps } from '@/Domain/Types/ChargeTypes'
import { PaymentMethodBadge } from '@/View/components/common/PaymentMethodBadge'
import { formatRequestDate, formatBudget } from '@/utils/formatters'

export const ChargeItemRow: React.FC<ChargeItemRowProps> = ({ charge, onPay, isPaying, showUnit, actionLabel, actionLoadingLabel }) => {
  const formattedDate = formatRequestDate(charge.created_at)
  const formattedAmount = formatBudget(charge.amount) ?? '0'
  const isPaid = charge.status === 'paid'

  return (
    <div className="bg-white/40 backdrop-blur-md rounded-2xl p-5 shadow-3d border border-white/50 hover:scale-[1.01] transition-all duration-200">
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-2">
          <Receipt size={16} className="text-slate-400" />
          <h3 className="text-base font-semibold text-slate-800 leading-tight">
            {charge.title}
          </h3>
        </div>

        <PaymentMethodBadge paymentMethod={charge.payment_method} />
      </div>

      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center gap-3 text-slate-500">
          <div className="flex items-center gap-1.5">
            <Calendar size={14} className="text-slate-400" />
            <span>
              {formattedDate} · {charge.period_label}
            </span>
          </div>

          {showUnit && (
            <div className="flex items-center gap-1.5">
              <Building2 size={14} className="text-slate-400" />
              <span>Unit {charge.unit_number}</span>
            </div>
          )}
        </div>

        <div className="flex items-center gap-3">
          <span className="text-base font-bold text-slate-800">
            {formattedAmount}
          </span>

          {onPay && !isPaid && (
            <button
              type="button"
              disabled={isPaying}
              onClick={() => onPay(charge.id)}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-slate-800 rounded-lg hover:bg-slate-700 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <CreditCard size={14} />
              {isPaying ? (actionLoadingLabel ?? 'Paying...') : (actionLabel ?? 'Pay')}
            </button>
          )}

          {isPaid && (
            <div className="flex items-center gap-1 text-xs font-medium text-emerald-600">
              <CheckCircle size={14} />
              <span>Paid</span>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
