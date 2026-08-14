import type { IFinancialService } from '@/Domain/Services/Interface/IFinancialService'
import type { SettlementPreview } from '@/Domain/Entities/Settlement'

export class PreviewSettlementUseCase {
  constructor(private financialService: IFinancialService) {}

  async execute(
    serviceRequestId: number,
    amount: number,
    paymentMethod: string
  ): Promise<SettlementPreview> {
    return await this.financialService.previewSettlement(
      serviceRequestId,
      amount,
      paymentMethod
    )
  }
}