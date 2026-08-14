import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { StatusBadge } from './StatusBadge'

describe('StatusBadge', () => {
  it('renders the label for a known status', () => {
    render(<StatusBadge status="in_progress" />)
    expect(screen.getByText('In progress')).toBeInTheDocument()
  })

  it('falls back to the raw status value for an unknown status', () => {
    render(<StatusBadge status="on_hold" />)
    expect(screen.getByText('on_hold')).toBeInTheDocument()
  })

  it('uses a custom config map when provided', () => {
    const customConfig = {
      confirmed: {
        label: 'Confirmed',
        color: 'text-green-700',
        bgColor: 'bg-green-100',
      },
    }

    render(<StatusBadge status="confirmed" config={customConfig} />)
    expect(screen.getByText('Confirmed')).toBeInTheDocument()
  })
})