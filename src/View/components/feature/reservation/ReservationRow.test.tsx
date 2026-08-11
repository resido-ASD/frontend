import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ReservationRow } from './ReservationRow'
import type { Reservation } from '@/Domain/Entities/Reservation'

const baseReservation: Reservation = {
  id: 1,
  session_id: 10,
  amenity_id: 5,
  amenity_name: 'Swimming pool',
  building_id: 2,
  building_name: 'Building A',
  start_time: '2026-08-11T09:00:00Z',
  end_time: '2026-08-11T10:00:00Z',
  status: 'confirmed',
  created_at: '2026-08-10T12:00:00Z',
  updated_at: '2026-08-10T12:00:00Z',
}

describe('ReservationRow', () => {
  it('renders the amenity name, status and building', () => {
    render(
      <ReservationRow
        reservation={baseReservation}
        isCancelling={false}
        onCancel={vi.fn()}
      />
    )

    expect(screen.getByText('Swimming pool')).toBeInTheDocument()
    expect(screen.getByText('Confirmed')).toBeInTheDocument()
    expect(screen.getByText('Building A')).toBeInTheDocument()
  })

  it('calls onCancel with the reservation id when cancel is clicked', async () => {
    const onCancel = vi.fn()
    const user = userEvent.setup()

    render(
      <ReservationRow
        reservation={baseReservation}
        isCancelling={false}
        onCancel={onCancel}
      />
    )

    await user.click(screen.getByRole('button', { name: /cancel/i }))
    expect(onCancel).toHaveBeenCalledWith(1)
  })

  it('does not render a cancel button for a cancelled reservation', () => {
    render(
      <ReservationRow
        reservation={{ ...baseReservation, status: 'cancelled' }}
        isCancelling={false}
        onCancel={vi.fn()}
      />
    )

    expect(
      screen.queryByRole('button', { name: /cancel/i })
    ).not.toBeInTheDocument()
  })
})