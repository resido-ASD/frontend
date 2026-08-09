import { describe, expect, it, vi, beforeEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import '@testing-library/jest-dom'
import type { User } from '@/Domain/Entities/User'

const { getUserMock, registerMock, loginMock, logoutMock } = vi.hoisted(() => ({
    getUserMock: vi.fn(),
    registerMock: vi.fn(),
    loginMock: vi.fn(),
    logoutMock: vi.fn(),
}))

vi.mock('@/Infrastructure/Services/AuthService', () => ({
    authService: {
        getUser: getUserMock,
        register: registerMock,
        login: loginMock,
        logout: logoutMock,
    },
}))

const { useAuth } = await import('./useAuth')

const mockUser: User = {
    id: 1,
    username: 'john_doe',
    email: 'john@example.com',
    role: 'resident' as any,
    firstName: 'John',
    lastName: 'Doe',
}

describe('useAuth', () => {
    beforeEach(() => {
        getUserMock.mockReset()
        registerMock.mockReset()
        loginMock.mockReset()
        logoutMock.mockReset()
    })

    it('initializes state based on stored user', () => {
        getUserMock.mockReturnValueOnce(mockUser)

        const { result } = renderHook(() => useAuth())

        expect(result.current.user).toEqual(mockUser)
        expect(result.current.isAuthenticated).toBe(true)
        expect(result.current.isLoading).toBe(false)
        expect(result.current.error).toBeNull()
    })

    it('handles login successfully and maps user data', async () => {
        getUserMock.mockReturnValueOnce(null)
        const apiResponse = {
            user: {
                id: 1,
                username: 'john_doe',
                email: 'john@example.com',
                role: 'resident',
                first_name: 'John',
                last_name: 'Doe',
            },
            token: 'fake-jwt-token',
        }
        loginMock.mockResolvedValueOnce(apiResponse)

        const { result } = renderHook(() => useAuth())

        let response
        await act(async () => {
            response = await result.current.login({
                username: 'john_doe',
                password: 'password123',
            })
        })

        expect(loginMock).toHaveBeenCalledWith({
            username: 'john_doe',
            password: 'password123',
        })
        expect(response).toEqual(apiResponse)
        expect(result.current.user).toEqual(mockUser)
        expect(result.current.isAuthenticated).toBe(true)
        expect(result.current.error).toBeNull()
        expect(result.current.isLoading).toBe(false)
    })

    it('sets error message when login fails', async () => {
        getUserMock.mockReturnValueOnce(null)
        const mockError = {
            response: {
                data: {
                    detail: 'Invalid credentials',
                },
            },
        }
        loginMock.mockRejectedValueOnce(mockError)

        const { result } = renderHook(() => useAuth())

        await act(async () => {
            try {
                await result.current.login({
                    username: 'john_doe',
                    password: 'wrong_password',
                })
            } catch (err) {
                expect(err).toEqual(mockError)
            }
        })

        expect(result.current.error).toBe('Invalid credentials')
        expect(result.current.isLoading).toBe(false)
    })

    it('handles registration successfully', async () => {
        getUserMock.mockReturnValueOnce(null)
        registerMock.mockResolvedValueOnce({ success: true })

        const { result } = renderHook(() => useAuth())

        const registerData = {
            username: 'new_user',
            email: 'new@example.com',
            password: 'password123',
        } as any

        let response
        await act(async () => {
            response = await result.current.register(registerData)
        })

        expect(registerMock).toHaveBeenCalledWith(registerData)
        expect(response).toEqual({ success: true })
        expect(result.current.isLoading).toBe(false)
        expect(result.current.error).toBeNull()
    })

    it('handles logout and clears user state', async () => {
        getUserMock.mockReturnValueOnce(mockUser)
        logoutMock.mockResolvedValueOnce(undefined)

        // Mock window.location.href
        const originalLocation = window.location
        delete (window as any).location
        window.location = { ...originalLocation, href: '' } as any

        const { result } = renderHook(() => useAuth())

        await act(async () => {
            await result.current.logout()
        })

        expect(logoutMock).toHaveBeenCalled()
        expect(result.current.user).toBeNull()
        expect(result.current.isAuthenticated).toBe(false)
        expect(window.location.href).toBe('/login')

        // Restore window.location
        window.location = originalLocation
    })
})