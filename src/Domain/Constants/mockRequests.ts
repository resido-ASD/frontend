import type { ServiceRequest } from '@/Domain/Entities/ServiceRequest'

export const mockRequests: ServiceRequest[] = [
  {
    id: 1,
    title: 'Broken pipe in bathroom',
    description: 'The pipe under the bathroom sink is leaking and causing water damage to the floor.',
    status: 'pending',
    resident: {
      id: 4,
      firstName: 'Mobina',
      lastName: 'Rashidi',
      email: 'mobina@gmail.com',
      username: 'mobina-03',
      role: 'resident',
    },
    assigned_worker: null,
    building_id: 1,
    unit_id: 101,
    created_at: '2026-07-01T10:30:00Z',
    updated_at: '2026-07-01T10:30:00Z',
  },
  {
    id: 2,
    title: 'Elevator not working',
    description: 'The main elevator in building A has been out of service since yesterday morning.',
    status: 'assigned',
    resident: {
      id: 5,
      firstName: 'Mahsa',
      lastName: 'Hajirahimi',
      email: 'mahsa@gmail.com',
      username: 'mahsa-01',
      role: 'resident',
    },
    assigned_worker: {
      id: 10,
      firstName: 'Farbod',
      lastName: 'Fattahi',
      email: 'farbod@gmail.com',
      username: 'farbod-w',
      role: 'service_worker',
    },
    building_id: 1,
    unit_id: null,
    created_at: '2026-06-30T08:15:00Z',
    updated_at: '2026-07-01T09:00:00Z',
  },
]