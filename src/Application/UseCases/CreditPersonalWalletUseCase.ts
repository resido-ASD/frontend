import type { IFinancialService } from '@/Domain/Services/Interface/IFinancialService'

export class CreditPersonalWalletUseCase {
  constructor(private financialService: IFinancialService) {}

  async execute(amount: number, description?: string): Promise<number> {
    return await this.financialService.creditPersonalWallet(amount, description)
  }
}
