import type { IFinancialService } from '@/Domain/Services/Interface/IFinancialService'
import type { UserWallet } from '@/Domain/Entities/UserWallet'

export class GetPersonalWalletUseCase {
  constructor(private financialService: IFinancialService) {}

  async execute(): Promise<UserWallet> {
    return await this.financialService.getPersonalWallet()
  }
}
