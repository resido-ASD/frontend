import type { ChargeItem } from '@/Domain/Entities/Charge'

export interface IChargeService {
  listForCurrentUnit(): Promise<ChargeItem[]>
}