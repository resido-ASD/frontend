import { describe, expect, it, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import '@testing-library/jest-dom'
import { Navbar } from './Navbar'
import { UserRole } from '@/Domain/Enums/UserRole'

const mockNavigate = vi.fn()
let mockPathname = '/'

vi.mock('react-router-dom', () => ({
    useNavigate: () => mockNavigate,
    useLocation: () => ({ pathname: mockPathname }),
}))

vi.mock('@/Domain/Enums/UserRole', () => ({
    UserRole: {
        RESIDENT: 'RESIDENT',
        MANAGER: 'MANAGER',
        EMPLOYEE: 'EMPLOYEE',
    },
    RoleConfig: {
        RESIDENT: { mainColor: 'bg-blue-500', contentColor: 'bg-white', textColor: 'text-blue-500' },
        MANAGER: { mainColor: 'bg-purple-500', contentColor: 'bg-white', textColor: 'text-purple-500' },
        EMPLOYEE: { mainColor: 'bg-green-500', contentColor: 'bg-white', textColor: 'text-green-500' },
    },
}))

describe('Navbar Component', () => {
    beforeEach(() => {
        mockNavigate.mockReset()
        mockPathname = '/'
    })

    it('renders correct navigation items for RESIDENT role', () => {
        render(<Navbar role={UserRole.RESIDENT as any} />)

        // Should render Home + Dashboard, Services, Charges
        const homeButtons = screen.getAllByRole('button', { name: 'Home' })
        const dashboardButtons = screen.getAllByRole('button', { name: 'Dashboard' })
        const servicesButtons = screen.getAllByRole('button', { name: 'Services' })
        const chargesButtons = screen.getAllByRole('button', { name: 'Charges' })

        expect(homeButtons.length).toBeGreaterThan(0)
        expect(dashboardButtons.length).toBeGreaterThan(0)
        expect(servicesButtons.length).toBeGreaterThan(0)
        expect(chargesButtons.length).toBeGreaterThan(0)
    })

    it('renders correct navigation items for MANAGER role', () => {
        render(<Navbar role={UserRole.MANAGER as any} />)

        expect(screen.getAllByRole('button', { name: 'Dashboard' }).length).toBeGreaterThan(0)
        expect(screen.getAllByRole('button', { name: 'Services' }).length).toBeGreaterThan(0)
        expect(screen.queryByRole('button', { name: 'Charges' })).not.toBeInTheDocument()
    })

    it('renders correct navigation items for EMPLOYEE role', () => {
        render(<Navbar role={UserRole.EMPLOYEE as any} />)

        expect(screen.getAllByRole('button', { name: 'Dashboard' }).length).toBeGreaterThan(0)
        expect(screen.getAllByRole('button', { name: 'My Tasks' }).length).toBeGreaterThan(0)
        expect(screen.getAllByRole('button', { name: 'History' }).length).toBeGreaterThan(0)
    })

    it('navigates when buttons are clicked', () => {
        render(<Navbar role={UserRole.RESIDENT as any} />)

        const homeButton = screen.getAllByRole('button', { name: 'Home' })[0]
        fireEvent.click(homeButton)
        expect(mockNavigate).toHaveBeenCalledWith('/')

        const servicesButton = screen.getAllByRole('button', { name: 'Services' })[0]
        fireEvent.click(servicesButton)
        expect(mockNavigate).toHaveBeenCalledWith('/services')
    })

    it('applies active styles based on current location pathname', () => {
        mockPathname = '/dashboard'
        render(<Navbar role={UserRole.RESIDENT as any} />)

        const dashboardButtons = screen.getAllByRole('button', { name: 'Dashboard' })
        expect(dashboardButtons[0]).toHaveClass('bg-white')
    })
})