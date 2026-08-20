export const RequestStatus = {
  PENDING: 'pending',
  ASSIGNED: 'assigned',
  IN_PROGRESS: 'in_progress',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
} as const

export const statusConfig: Record<string, { label: string; color: string; bgColor: string }> = {
  pending: {
    label: 'Pending',
    color: 'text-amber-700',
    bgColor: 'bg-amber-100',
  },
  assigned: {
    label: 'Assigned',
    color: 'text-blue-700',
    bgColor: 'bg-blue-100',
  },
  in_progress: {
    label: 'In progress',
    color: 'text-purple-700',
    bgColor: 'bg-purple-100',
  },
  completed: {
    label: 'Completed',
    color: 'text-green-700',
    bgColor: 'bg-green-100',
  },
  cancelled: {
    label: 'Cancelled',
    color: 'text-red-700',
    bgColor: 'bg-red-100',
  },
}

export const PaymentMethod = {
  SPLIT_EQUALLY: 'split_equally',
  REQUESTER_CHARGE: 'requester_charge',
  BUILDING_WALLET: 'building_wallet',
  MONTHLY_CHARGE: 'monthly_charge',
} as const

interface BadgeConfig {
  label: string
  color: string
  bgColor: string
  borderColor: string
}

export const paymentMethodConfig: Record<string, BadgeConfig> = {
  split_equally: {
    label: 'Split equally among units',
    color: 'text-indigo-700',
    bgColor: 'bg-indigo-100',
    borderColor: 'border-transparent',
  },
  requester_charge: {
    label: 'Charged to requesting unit',
    color: 'text-violet-700',
    bgColor: 'bg-violet-100',
    borderColor: 'border-transparent',
  },
  building_wallet: {
    label: 'Paid from building wallet',
    color: 'text-emerald-700',
    bgColor: 'bg-emerald-100',
    borderColor: 'border-transparent',
  },
  monthly_charge: {
    label: 'Monthly charge',
    color: 'text-cyan-700',
    bgColor: 'bg-cyan-100',
    borderColor: 'border-transparent',
  },
}

export const paymentMethodPendingConfig: BadgeConfig = {
  label: 'Payment method pending',
  color: 'text-amber-700',
  bgColor: 'bg-amber-50',
  borderColor: 'border-dashed border-amber-300',
}