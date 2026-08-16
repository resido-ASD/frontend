import type { IFinancialService } from '@/Domain/Services/Interface/IFinancialService'
import type { SettlementResult } from '@/Domain/Entities/Settlement'

export class SettleServiceCostUseCase {
  constructor(private financialService: IFinancialService) {}

  async execute(
    serviceRequestId: number,
    amount: number,
    paymentMethod: string
  ): Promise<SettlementResult> {
    return await this.financialService.settle(serviceRequestId, amount, paymentMethod)
  }
}