import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { AmenitySessionCard } from './AmenitySessionCard'
import type { AmenitySessionAvailability } from '@/Domain/Entities/Amenity'

const baseSession: AmenitySessionAvailability = {
  id: 1,
  amenity_id: 5,
  amenity_name: 'Swimming pool',
  description: 'Indoor pool session',
  building_id: 2,
  building_name: 'Building A',
  capacity: 10,
  status: 'active',
  confirmed_reservations: 3,
  remaining_capacity: 7,
  start_time: '2026-08-11T09:00:00Z',
  end_time: '2026-08-11T10:00:00Z',
}

describe('AmenitySessionCard', () => {
  it('renders the amenity name and remaining capacity', () => {
    render(
      <AmenitySessionCard
        session={baseSession}
        isBooking={false}
        onBook={vi.fn()}
      />
    )

    expect(screen.getByText('Swimming pool')).toBeInTheDocument()
    expect(screen.getByText('7 spots left')).toBeInTheDocument()
  })

  it('calls onBook with the session id when booking', async () => {
    const onBook = vi.fn()
    const user = userEvent.setup()

    render(
      <AmenitySessionCard session={baseSession} isBooking={false} onBook={onBook} />
    )

    await user.click(screen.getByRole('button', { name: /book this session/i }))
    expect(onBook).toHaveBeenCalledWith(1)
  })

  it('disables the book button and shows "Full" when there is no remaining capacity', () => {
    render(
      <AmenitySessionCard
        session={{ ...baseSession, remaining_capacity: 0 }}
        isBooking={false}
        onBook={vi.fn()}
      />
    )

    expect(screen.getByText('Full')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /fully booked/i })).toBeDisabled()
  })
})