import type { ChargeItem } from '@/Domain/Entities/Charge'

export interface ChargeItemRowProps {
  charge: ChargeItem
  onPay?: (chargeId: number) => void
  isPaying?: boolean
  showUnit?: boolean
  actionLabel?: string
  actionLoadingLabel?: string
}