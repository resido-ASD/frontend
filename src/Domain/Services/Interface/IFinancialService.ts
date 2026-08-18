import type { SettlementPreview, SettlementResult } from '@/Domain/Entities/Settlement'
import type { BuildingWallet } from '@/Domain/Entities/BuildingWallet'
import type { UserWallet } from '@/Domain/Entities/UserWallet'
import type { WalletTransaction } from '@/Domain/Entities/WalletTransaction'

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

  getBuildingWalletTransactions(buildingId: number): Promise<WalletTransaction[]>

  getPersonalWallet(): Promise<UserWallet>

  creditPersonalWallet(amount: number, description?: string): Promise<number>

  creditBuildingWallet(buildingId: number, amount: number, description?: string): Promise<number>
}