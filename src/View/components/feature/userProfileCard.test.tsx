import {render, screen} from '@testing-library/react'
import {describe, expect, it} from 'vitest'

import UserProfileCard from '@/View/components/feature/UserProfileCard'
import type {User} from '@/Domain/Entities/User'

describe('UserProfileCard', () => {
    const baseUser: User = {
        id: 1,
        username: 'test_user',
        email: 'test@example.com',
        role: 'resident',
        firstName: 'Test',
        lastName: 'User',
        managed_buildings: [],
        active_residency: null,
    }

    it('renders basic user information correctly', () => {
        render(
            <UserProfileCard
                user={baseUser}
            />
        )

        expect(
            screen.getByText('Test User')
        ).toBeInTheDocument()

        expect(
            screen.getByText('@test_user')
        ).toBeInTheDocument()

        expect(
            screen.getByText('test@example.com')
        ).toBeInTheDocument()

        expect(
            screen.getByText('Resident Member')
        ).toBeInTheDocument()
    })

    it('shows resident building name from active residency', () => {
        const resident: User = {
            ...baseUser,
            role: 'resident',
            active_residency: {
                building: {
                    id: 10,
                    name: 'Resident Building',
                },
                unit: {
                    id: 2,
                    unit_number: '101',
                },
            },
        }

        render(
            <UserProfileCard
                user={resident}
            />
        )

        expect(
            screen.getByText('Assigned Property')
        ).toBeInTheDocument()

        expect(
            screen.getByText('Resident Building')
        ).toBeInTheDocument()
    })

    it('shows manager building name from managed buildings', () => {
        const manager: User = {
            ...baseUser,
            role: 'manager',
            managed_buildings: [
                {
                    id: 20,
                    name: 'Manager Building',
                },
            ],
            active_residency: null,
        }

        render(
            <UserProfileCard
                user={manager}
            />
        )

        expect(
            screen.getByText('Building Manager')
        ).toBeInTheDocument()

        expect(
            screen.getByText('Assigned Property')
        ).toBeInTheDocument()

        expect(
            screen.getByText('Manager Building')
        ).toBeInTheDocument()
    })

    it('does not show building information for service workers', () => {
        const worker: User = {
            ...baseUser,
            role: 'service_worker',
            managed_buildings: [],
            active_residency: null,
        }

        render(
            <UserProfileCard
                user={worker}
            />
        )

        expect(
            screen.getByText('Employee')
        ).toBeInTheDocument()

        expect(
            screen.queryByText('Assigned Property')
        ).not.toBeInTheDocument()
    })

    it('does not show assigned property when no building is available', () => {
        const residentWithoutBuilding: User = {
            ...baseUser,
            role: 'resident',
            active_residency: null,
        }

        render(
            <UserProfileCard
                user={residentWithoutBuilding}
            />
        )

        expect(
            screen.queryByText('Assigned Property')
        ).not.toBeInTheDocument()
    })
})