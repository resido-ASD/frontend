import { describe, expect, it, vi, beforeEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import '@testing-library/jest-dom'
import type { User } from '@/Domain/Entities/User'

const { getUserMock, registerMock, loginMock, logoutMock, getTokenMock } = vi.hoisted(() => ({
    getUserMock: vi.fn(),
    registerMock: vi.fn(),
    loginMock: vi.fn(),
    logoutMock: vi.fn(),
    getTokenMock: vi.fn().mockReturnValue(null),
}))

vi.mock('@/Infrastructure/Services/AuthService', () => ({
    authService: {
        getUser: getUserMock,
        register: registerMock,
        login: loginMock,
        logout: logoutMock,
        getToken: getTokenMock,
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
        getTokenMock.mockReturnValue(null)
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

    it('sets generic error when login fails without detail', async () => {
        getUserMock.mockReturnValueOnce(null)
        loginMock.mockRejectedValueOnce(new Error('Network Error'))

        const { result } = renderHook(() => useAuth())

        await act(async () => {
            try {
                await result.current.login({ username: 'user', password: 'pass' })
            } catch {}
        })

        expect(result.current.error).toBe('Invalid username or password')
        expect(result.current.isLoading).toBe(false)
    })

    it('maps resident role correctly on login', async () => {
        getUserMock.mockReturnValueOnce(null)
        loginMock.mockResolvedValueOnce({
            user: {
                id: 10,
                username: 'ali',
                email: 'ali@test.com',
                role: 'resident',
                first_name: 'Ali',
                last_name: 'Rezaei',
            },
            access: 'at',
            refresh: 'rt',
        })

        const { result } = renderHook(() => useAuth())

        await act(async () => {
            await result.current.login({ username: 'ali', password: 'pass123' })
        })

        expect(result.current.user).toEqual({
            id: 10,
            username: 'ali',
            email: 'ali@test.com',
            role: 'resident',
            firstName: 'Ali',
            lastName: 'Rezaei',
        })
        expect(result.current.isAuthenticated).toBe(true)
    })

    it('maps service_worker role correctly on login', async () => {
        getUserMock.mockReturnValueOnce(null)
        loginMock.mockResolvedValueOnce({
            user: {
                id: 20,
                username: 'worker1',
                email: 'w@test.com',
                role: 'service_worker',
                first_name: 'Hassan',
                last_name: 'Karimi',
            },
            access: 'at',
            refresh: 'rt',
        })

        const { result } = renderHook(() => useAuth())

        await act(async () => {
            await result.current.login({ username: 'worker1', password: 'pass123' })
        })

        expect(result.current.user?.role).toBe('service_worker')
        expect(result.current.user?.firstName).toBe('Hassan')
    })

    it('handles logout and clears user state', async () => {
        getUserMock.mockReturnValueOnce(mockUser)
        logoutMock.mockResolvedValueOnce(undefined)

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

        window.location = originalLocation as any
    })
})