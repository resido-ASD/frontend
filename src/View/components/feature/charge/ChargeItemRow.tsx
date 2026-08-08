import React from 'react'
import { Calendar, Receipt } from 'lucide-react'
import type { ChargeItemRowProps } from '@/Domain/Types/ChargeTypes'
import { PaymentMethodBadge } from '@/View/components/common/PaymentMethodBadge'
import { formatRequestDate, formatBudget } from '@/utils/formatters'

export const ChargeItemRow: React.FC<ChargeItemRowProps> = ({ charge }) => {
  const formattedDate = formatRequestDate(charge.created_at)
  const formattedAmount = formatBudget(charge.amount) ?? '0'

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
        <div className="flex items-center gap-1.5 text-slate-500">
          <Calendar size={14} className="text-slate-400" />
          <span>
            {formattedDate} · {charge.period_label}
          </span>
        </div>

        <span className="text-base font-bold text-slate-800">
          {formattedAmount}
        </span>
      </div>
    </div>
  )
}