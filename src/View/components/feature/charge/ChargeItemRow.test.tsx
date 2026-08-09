import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { ChargeItemRow } from './ChargeItemRow'
import { PaymentMethod } from '@/Domain/Enums/ServiceRequestEnums'
import type { ChargeItem } from '@/Domain/Entities/Charge'

const charge: ChargeItem = {
  id: 1,
  title: 'Plumbing repair - unit 4B',
  amount: 450000,
  payment_method: PaymentMethod.SPLIT_EQUALLY,
  service_request_id: 12,
  period_label: 'August 2026',
  created_at: '2026-08-01T09:00:00Z',
}

describe('ChargeItemRow', () => {
  it('renders the title, formatted amount and payment method badge', () => {
    render(<ChargeItemRow charge={charge} />)

    expect(screen.getByText('Plumbing repair - unit 4B')).toBeInTheDocument()
    expect(screen.getByText('450,000')).toBeInTheDocument()
    expect(screen.getByText('Split equally among units')).toBeInTheDocument()
  })

  it('renders the formatted date together with the period label', () => {
    render(<ChargeItemRow charge={charge} />)
    expect(screen.getByText('Aug 1, 2026 · August 2026')).toBeInTheDocument()
  })
})