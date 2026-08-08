import type { ChargeItem } from '@/Domain/Entities/Charge'
import type { IChargeService } from '@/Domain/Services/Interface/IChargeService'

export class GetChargesUseCase {
  constructor(private readonly chargeService: IChargeService) {}

  execute(): Promise<ChargeItem[]> {
    return this.chargeService.listForCurrentUnit()
  }
}