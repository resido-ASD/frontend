import type { IChargeService } from '@/Domain/Services/Interface/IChargeService'

export class PayChargeUseCase {
  constructor(private readonly chargeService: IChargeService) {}

  payAsResident(chargeId: number, useWallet: boolean): Promise<void> {
    return this.chargeService.payCharge(chargeId, useWallet)
  }

  markPaidAsManager(chargeId: number): Promise<void> {
    return this.chargeService.markChargePaid(chargeId)
  }
}
