import type { IChargeService, MonthlyChargeInput } from '@/Domain/Services/Interface/IChargeService'
import type { ChargeItem } from '@/Domain/Entities/Charge'
import { httpClient } from '@/Infrastructure/Configuration/HttpClient'
import type { ApiResidentCharge, ApiMonthlyChargeCreate } from '@/Infrastructure/Interfaces/FinancialDto'

const mapCharge = (dto: ApiResidentCharge): ChargeItem => ({
  id: dto.id,
  title: dto.title,
  amount: dto.amount,
  payment_method: dto.payment_method,
  service_request_id: dto.service_request_id,
  period_label: dto.period_label,
  period_status: dto.period_status,
  unit_id: dto.unit_id,
  unit_number: dto.unit_number,
  status: dto.status as 'unpaid' | 'paid',
  paid_at: dto.paid_at,
  created_at: dto.created_at,
})

export class ChargeService implements IChargeService {
  async listForCurrentUnit(): Promise<ChargeItem[]> {
    const response = await httpClient.get<ApiResidentCharge[]>('/financial/charges/')
    return response.data.map(mapCharge)
  }

  async listForBuilding(buildingId: number): Promise<ChargeItem[]> {
    const response = await httpClient.get<ApiResidentCharge[]>(
      `/financial/buildings/${buildingId}/charges/`
    )
    return response.data.map(mapCharge)
  }

  async payCharge(chargeId: number, useWallet: boolean): Promise<void> {
    await httpClient.post(`/financial/charges/${chargeId}/pay/`, { use_wallet: useWallet })
  }

  async markChargePaid(chargeId: number): Promise<void> {
    await httpClient.post(`/financial/charges/${chargeId}/mark-paid/`)
  }

  async createMonthlyCharges(buildingName: string, input: MonthlyChargeInput): Promise<void> {
    const payload: ApiMonthlyChargeCreate = {
      amount: input.amount.toFixed(2),
      title: input.title,
    }
    if (input.billing_period_id) payload.billing_period_id = input.billing_period_id
    if (input.unit_ids) payload.unit_ids = input.unit_ids
    await httpClient.post(`/financial/buildings/${buildingName}/monthly-charges/`, payload)
  }
}

export const chargeService = new ChargeService()