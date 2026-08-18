import type { ChargeItem } from '@/Domain/Entities/Charge'

export interface IChargeService {
  listForCurrentUnit(): Promise<ChargeItem[]>
  listForBuilding(buildingId: number): Promise<ChargeItem[]>
  payCharge(chargeId: number, useWallet: boolean): Promise<void>
  markChargePaid(chargeId: number): Promise<void>
}