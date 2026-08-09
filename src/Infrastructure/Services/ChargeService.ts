import type { IChargeService } from '@/Domain/Services/Interface/IChargeService'
import type { ChargeItem } from '@/Domain/Entities/Charge'
import { PaymentMethod } from '@/Domain/Enums/ServiceRequestEnums'

const MOCK_CHARGES: ChargeItem[] = [
  {
    id: 1,
    title: 'Plumbing repair - unit 4B',
    amount: 450000,
    payment_method: PaymentMethod.SPLIT_EQUALLY,
    service_request_id: 12,
    period_label: 'August 2026',
    created_at: '2026-08-01T09:00:00Z',
  },
  {
    id: 2,
    title: 'Elevator maintenance',
    amount: 220000,
    payment_method: PaymentMethod.BUILDING_WALLET,
    service_request_id: 9,
    period_label: 'August 2026',
    created_at: '2026-08-03T11:30:00Z',
  },
  {
    id: 3,
    title: 'Private wiring fix - unit 4B',
    amount: 680000,
    payment_method: PaymentMethod.REQUESTER_CHARGE,
    service_request_id: 15,
    period_label: 'August 2026',
    created_at: '2026-08-05T15:45:00Z',
  },
]

export class ChargeService implements IChargeService {
  async listForCurrentUnit(): Promise<ChargeItem[]> {
    return Promise.resolve(MOCK_CHARGES)
  }
}

export const chargeService = new ChargeService()