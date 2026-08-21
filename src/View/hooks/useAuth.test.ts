import {beforeEach, describe, expect, it, vi} from 'vitest'
import {act, renderHook} from '@testing-library/react'
import '@testing-library/jest-dom'
import type {User} from '@/Domain/Entities/User'

const {
    getUserMock,
    registerMock,
    loginMock,
    logoutMock,
    getTokenMock,
    fetchCurrentUserMock,
} = vi.hoisted(() => ({
    getUserMock: vi.fn(),
    registerMock: vi.fn(),
    loginMock: vi.fn(),
    logoutMock: vi.fn(),
    getTokenMock: vi.fn(),
    fetchCurrentUserMock: vi.fn(),
}))

vi.mock(
    '@/Infrastructure/Services/AuthService',
    () => ({
        authService: {
            getUser: getUserMock,
            register: registerMock,
            login: loginMock,
            logout: logoutMock,
            getToken: getTokenMock,
            fetchCurrentUser: fetchCurrentUserMock,
        },
    })
)

const {useAuth} = await import('./useAuth')

const mockUser: User = {
    id: 1,
    username: 'john_doe',
    email: 'john@example.com',
    role: 'resident',
    firstName: 'John',
    lastName: 'Doe',
}

describe('useAuth', () => {
    beforeEach(() => {
        getUserMock.mockReset()
        registerMock.mockReset()
        loginMock.mockReset()
        logoutMock.mockReset()
        getTokenMock.mockReset()
        fetchCurrentUserMock.mockReset()

        getTokenMock.mockReturnValue(null)
    })

    it('initializes state based on stored user', () => {
        getUserMock.mockReturnValueOnce(mockUser)

        const {result} = renderHook(() =>
            useAuth()
        )

        expect(result.current.user).toEqual(
            mockUser
        )

        expect(
            result.current.isAuthenticated
        ).toBe(true)

        expect(result.current.isLoading).toBe(
            false
        )

        expect(result.current.error).toBeNull()
    })

    it('handles login successfully and loads stored user data', async () => {
        getUserMock
            .mockReturnValueOnce(null)
            .mockReturnValueOnce(mockUser)

        const apiResponse = {
            user: {
                id: 1,
                username: 'john_doe',
                email: 'john@example.com',
                role: 'resident',
                first_name: 'John',
                last_name: 'Doe',
            },
            access: 'fake-access-token',
            refresh: 'fake-refresh-token',
        }

        loginMock.mockResolvedValueOnce(
            apiResponse
        )

        const {result} = renderHook(() =>
            useAuth()
        )

        let response

        await act(async () => {
            response =
                await result.current.login({
                    username: 'john_doe',
                    password: 'password123',
                })
        })

        expect(loginMock).toHaveBeenCalledWith({
            username: 'john_doe',
            password: 'password123',
        })

        expect(response).toEqual(apiResponse)

        expect(result.current.user).toEqual(
            mockUser
        )

        expect(
            result.current.isAuthenticated
        ).toBe(true)

        expect(result.current.error).toBeNull()

        expect(result.current.isLoading).toBe(
            false
        )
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

        loginMock.mockRejectedValueOnce(
            mockError
        )

        const {result} = renderHook(() =>
            useAuth()
        )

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

        expect(result.current.error).toBe(
            'Invalid credentials'
        )

        expect(result.current.isLoading).toBe(
            false
        )
    })

    it('handles registration successfully', async () => {
        getUserMock.mockReturnValueOnce(null)

        registerMock.mockResolvedValueOnce({
            success: true,
        })

        const {result} = renderHook(() =>
            useAuth()
        )

        const registerData = {
            username: 'new_user',
            email: 'new@example.com',
            password: 'password123',
        } as any

        let response

        await act(async () => {
            response =
                await result.current.register(
                    registerData
                )
        })

        expect(
            registerMock
        ).toHaveBeenCalledWith(registerData)

        expect(response).toEqual({
            success: true,
        })

        expect(result.current.isLoading).toBe(
            false
        )

        expect(result.current.error).toBeNull()
    })

    it('sets generic error when login fails without detail', async () => {
        getUserMock.mockReturnValueOnce(null)

        loginMock.mockRejectedValueOnce(
            new Error('Network Error')
        )

        const {result} = renderHook(() =>
            useAuth()
        )

        await act(async () => {
            try {
                await result.current.login({
                    username: 'user',
                    password: 'pass',
                })
            } catch {
                // Expected rejection
            }
        })

        expect(result.current.error).toBe(
            'Invalid username or password'
        )

        expect(result.current.isLoading).toBe(
            false
        )
    })

    it('maps resident role correctly on login', async () => {
        const residentUser: User = {
            id: 10,
            username: 'ali',
            email: 'ali@test.com',
            role: 'resident',
            firstName: 'Ali',
            lastName: 'Rezaei',
        }

        getUserMock
            .mockReturnValueOnce(null)
            .mockReturnValueOnce(residentUser)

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

        const {result} = renderHook(() =>
            useAuth()
        )

        await act(async () => {
            await result.current.login({
                username: 'ali',
                password: 'pass123',
            })
        })

        expect(result.current.user).toEqual(
            residentUser
        )

        expect(
            result.current.isAuthenticated
        ).toBe(true)
    })

    it('maps service_worker role correctly on login', async () => {
        const workerUser: User = {
            id: 20,
            username: 'worker1',
            email: 'w@test.com',
            role: 'service_worker',
            firstName: 'Hassan',
            lastName: 'Karimi',
        }

        getUserMock
            .mockReturnValueOnce(null)
            .mockReturnValueOnce(workerUser)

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

        const {result} = renderHook(() =>
            useAuth()
        )

        await act(async () => {
            await result.current.login({
                username: 'worker1',
                password: 'pass123',
            })
        })

        expect(
            result.current.user?.role
        ).toBe('service_worker')

        expect(
            result.current.user?.firstName
        ).toBe('Hassan')
    })

    it('refreshes current user when an access token exists', async () => {
        const refreshedUser: User = {
            ...mockUser,
            managed_buildings: [],
            active_residency: {
                building: {
                    id: 1,
                    name: 'Test Building',
                },
                unit: {
                    id: 4,
                    unit_number: '101',
                },
            },
        }

        getUserMock.mockReturnValueOnce(
            mockUser
        )

        getTokenMock.mockReturnValueOnce(
            'access-token'
        )

        fetchCurrentUserMock.mockResolvedValueOnce(
            refreshedUser
        )

        const {result} = renderHook(() =>
            useAuth()
        )

        await act(async () => {
            await Promise.resolve()
        })

        expect(
            fetchCurrentUserMock
        ).toHaveBeenCalledTimes(1)

        expect(result.current.user).toEqual(
            refreshedUser
        )
    })

    it('handles logout and clears user state', async () => {
        getUserMock.mockReturnValueOnce(
            mockUser
        )

        logoutMock.mockResolvedValueOnce(
            undefined
        )

        const originalLocation =
            window.location

        delete (window as any).location

        window.location = {
            ...originalLocation,
            href: '',
        } as any

        const {result} = renderHook(() =>
            useAuth()
        )

        await act(async () => {
            await result.current.logout()
        })

        expect(
            logoutMock
        ).toHaveBeenCalled()

        expect(result.current.user).toBeNull()

        expect(
            result.current.isAuthenticated
        ).toBe(false)

        expect(window.location.href).toBe(
            '/login'
        )

        window.location =
            originalLocation as any
    })
})