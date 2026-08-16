import type { SettlementPreview, SettlementResult } from '@/Domain/Entities/Settlement'
import type { BuildingWallet } from '@/Domain/Entities/BuildingWallet'

export interface IFinancialService {
  previewSettlement(
    serviceRequestId: number,
    amount: number,
    paymentMethod: string
  ): Promise<SettlementPreview>

  settle(
    serviceRequestId: number,
    amount: number,
    paymentMethod: string
  ): Promise<SettlementResult>

  getBuildingWallets(): Promise<BuildingWallet[]>
}