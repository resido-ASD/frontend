import type { ChargeItem } from '@/Domain/Entities/Charge'

export interface MonthlyChargeInput {
  amount: number
  title: string
  billing_period_id?: number
  unit_ids?: number[]
}

export interface IChargeService {
  listForCurrentUnit(): Promise<ChargeItem[]>
  listForBuilding(buildingId: number): Promise<ChargeItem[]>
  payCharge(chargeId: number, useWallet: boolean): Promise<void>
  markChargePaid(chargeId: number): Promise<void>
  createMonthlyCharges(buildingName: string, input: MonthlyChargeInput): Promise<void>
}