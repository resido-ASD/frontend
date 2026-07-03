import React from 'react'
import type { StatusBadgeProps } from '@/Domain/Types/ServiceRequestTypes'
import { statusConfig } from '@/Domain/Enums/ServiceRequestEnums'

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const config = statusConfig[status] || {
    label: status,
    color: 'text-slate-700',
    bgColor: 'bg-slate-100',
  }

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.bgColor} ${config.color}`}
    >
      {config.label}
    </span>
  )
}