import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { PaymentMethodBadge } from './PaymentMethodBadge'
import { PaymentMethod } from '@/Domain/Enums/ServiceRequestEnums'

describe('PaymentMethodBadge', () => {
  it('renders the label for a known payment method', () => {
    render(<PaymentMethodBadge paymentMethod={PaymentMethod.SPLIT_EQUALLY} />)
    expect(screen.getByText('Split equally among units')).toBeInTheDocument()
  })

  it('renders a pending state when payment method is null', () => {
    render(<PaymentMethodBadge paymentMethod={null} />)
    expect(screen.getByText('Payment method pending')).toBeInTheDocument()
  })

  it('falls back to pending for an unrecognized payment method value', () => {
    render(<PaymentMethodBadge paymentMethod="unknown_method" />)
    expect(screen.getByText('Payment method pending')).toBeInTheDocument()
  })
})