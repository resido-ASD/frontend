import type { IFinancialService } from '@/Domain/Services/Interface/IFinancialService'

export class CreditBuildingWalletUseCase {
  constructor(private financialService: IFinancialService) {}

  async execute(buildingId: number, amount: number, description?: string): Promise<number> {
    return await this.financialService.creditBuildingWallet(buildingId, amount, description)
  }
}
