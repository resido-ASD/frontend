import { describe, expect, it, vi } from 'vitest'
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
  period_status: 'active',
  unit_id: 4,
  unit_number: '4B',
  status: 'unpaid',
  paid_at: null,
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

  it('renders Pay button when onPay is provided and charge is unpaid', () => {
    const onPay = vi.fn()
    render(<ChargeItemRow charge={charge} onPay={onPay} />)

    expect(screen.getByText('Pay')).toBeInTheDocument()
  })

  it('renders Paid badge when charge is paid', () => {
    const paidCharge = { ...charge, status: 'paid' as const, paid_at: '2026-08-10T12:00:00Z' }
    render(<ChargeItemRow charge={paidCharge} />)

    expect(screen.getByText('Paid')).toBeInTheDocument()
    expect(screen.queryByText('Pay')).not.toBeInTheDocument()
  })

  it('renders unit number when showUnit is true', () => {
    render(<ChargeItemRow charge={charge} showUnit />)

    expect(screen.getByText('Unit 4B')).toBeInTheDocument()
  })

  it('does not render unit number when showUnit is false', () => {
    render(<ChargeItemRow charge={charge} />)

    expect(screen.queryByText('Unit 4B')).not.toBeInTheDocument()
  })
})
