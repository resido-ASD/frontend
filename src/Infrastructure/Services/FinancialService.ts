import type { IFinancialService } from '@/Domain/Services/Interface/IFinancialService'
import type { SettlementPreview, SettlementResult } from '@/Domain/Entities/Settlement'
import type { BuildingWallet } from '@/Domain/Entities/BuildingWallet'
import { httpClient } from '@/Infrastructure/Configuration/HttpClient'
import type {
  ApiBuildingWallet,
  ApiSettlementPreview,
  ApiServiceCost,
} from '@/Infrastructure/Interfaces/FinancialDto'

const mapPreview = (dto: ApiSettlementPreview): SettlementPreview => ({
  serviceRequestId: dto.service_request_id,
  amount: dto.amount,
  paymentMethod: dto.payment_method,
  billingPeriodId: dto.billing_period_id,
  billingPeriodLabel: dto.billing_period_label,
  allocations: dto.allocations.map((allocation) => ({
    unitId: allocation.unit_id,
    unitNumber: allocation.unit_number,
    amount: allocation.amount,
  })),
  walletBalance: dto.wallet_balance,
  walletBalanceAfter: dto.wallet_balance_after,
  canSettle: dto.can_settle,
})

const mapServiceCost = (dto: ApiServiceCost): SettlementResult => ({
  id: dto.id,
  serviceRequestId: dto.service_request_id,
  amount: dto.amount,
  paymentMethod: dto.payment_method,
  billingPeriodId: dto.billing_period_id,
  settledById: dto.settled_by_id,
  settledAt: dto.settled_at,
  createdAt: dto.created_at,
})

const mapBuildingWallet = (dto: ApiBuildingWallet): BuildingWallet => ({
  buildingId: dto.building_id,
  buildingName: dto.building_name,
  balance: dto.balance,
})

export class FinancialService implements IFinancialService {
  async previewSettlement(
    serviceRequestId: number,
    amount: number,
    paymentMethod: string
  ): Promise<SettlementPreview> {
    const response = await httpClient.post<ApiSettlementPreview>(
      `/financial/service-requests/${serviceRequestId}/settlement-preview/`,
      { amount, payment_method: paymentMethod }
    )
    return mapPreview(response.data)
  }

  async settle(
    serviceRequestId: number,
    amount: number,
    paymentMethod: string
  ): Promise<SettlementResult> {
    const response = await httpClient.post<ApiServiceCost>(
      `/financial/service-requests/${serviceRequestId}/settle/`,
      { amount, payment_method: paymentMethod }
    )
    return mapServiceCost(response.data)
  }

  async getBuildingWallets(): Promise<BuildingWallet[]> {
    const response = await httpClient.get<ApiBuildingWallet[]>('/financial/wallet/')
    return response.data.map(mapBuildingWallet)
  }
}

export const financialService = new FinancialService()