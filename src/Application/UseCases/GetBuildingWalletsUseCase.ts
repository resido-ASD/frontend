import type { IFinancialService } from '@/Domain/Services/Interface/IFinancialService'
import type { BuildingWallet } from '@/Domain/Entities/BuildingWallet'

export class GetBuildingWalletsUseCase {
  constructor(private financialService: IFinancialService) {}

  async execute(): Promise<BuildingWallet[]> {
    return await this.financialService.getBuildingWallets()
  }
}
