import React from 'react'
import type { StatusBadgeProps } from '@/Domain/Types/ServiceRequestTypes'
import { statusConfig as defaultStatusConfig } from '@/Domain/Enums/ServiceRequestEnums'

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  config,
}) => {
  const resolvedConfig = (config ?? defaultStatusConfig)[status] || {
    label: status,
    color: 'text-slate-700',
    bgColor: 'bg-slate-100',
  }

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${resolvedConfig.bgColor} ${resolvedConfig.color}`}
    >
      {resolvedConfig.label}
    </span>
  )
}