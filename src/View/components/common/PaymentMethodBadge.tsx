import React from 'react'
import type { PaymentMethodBadgeProps } from '@/Domain/Types/ServiceRequestTypes'
import {
  paymentMethodConfig,
  paymentMethodPendingConfig,
} from '@/Domain/Enums/ServiceRequestEnums'

export const PaymentMethodBadge: React.FC<PaymentMethodBadgeProps> = ({
  paymentMethod,
}) => {
  const config = paymentMethod
    ? paymentMethodConfig[paymentMethod] ?? paymentMethodPendingConfig
    : paymentMethodPendingConfig

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${config.bgColor} ${config.color} ${config.borderColor}`}
    >
      {config.label}
    </span>
  )
}