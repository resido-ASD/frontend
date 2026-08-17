import type { ChargeItem } from '@/Domain/Entities/Charge'
import type { IChargeService } from '@/Domain/Services/Interface/IChargeService'

export class GetChargesUseCase {
  constructor(private readonly chargeService: IChargeService) {}

  executeForCurrentUnit(): Promise<ChargeItem[]> {
    return this.chargeService.listForCurrentUnit()
  }

  executeForBuilding(buildingId: number): Promise<ChargeItem[]> {
    return this.chargeService.listForBuilding(buildingId)
  }
}