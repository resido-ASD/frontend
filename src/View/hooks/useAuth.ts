import {useEffect, useState} from 'react'
import type {User} from '@/Domain/Entities/User'
import type {LoginRequest, RegisterRequest} from '@/Domain/Services/Interface/IAuthService'
import {authService} from '@/Infrastructure/Services/AuthService'

export const useAuth = () => {
    const [user, setUser] =
        useState<User | null>(
            authService.getUser()
        )

  useEffect(() => {
    if (!authService.getToken()) return
    httpClient.get('/auth/me/').then(({data}) => {
      const me = data as { managed_buildings?: { id: number }[] }
      const refreshed: User = {
        id: data.id,
        username: data.username,
        email: data.email,
        role: data.role,
        firstName: data.first_name,
        lastName: data.last_name,
        managerApprovalStatus: data.manager_approval_status,
        buildingId: me.managed_buildings?.[0]?.id,
        active_residency: data.active_residency ?? null,
      }
      localStorage.setItem('user', JSON.stringify(refreshed))
      setUser(refreshed)
    }).catch(() => {})
  }, [])

    const [error, setError] =
        useState<string | null>(null)

    useEffect(() => {
        if (!authService.getToken()) {
            return
        }

        authService
            .fetchCurrentUser()
            .then((currentUser) => {
                setUser(currentUser)
            })
            .catch(() => {
                // Auth errors are handled by httpClient
            })
    }, [])

    const register = async (
        data: RegisterRequest
    ) => {
        setIsLoading(true)
        setError(null)

        try {
            return await authService.register(
                data
            )
        } catch (err: any) {
            const responseData =
                err.response?.data

            const message =
                responseData?.detail ||
                responseData?.message ||
                'Registration failed. Please check your inputs.'

            setError(message)

            err.fieldErrors =
                responseData &&
                typeof responseData === 'object'
                    ? responseData
                    : {}

            throw err
        } finally {
            setIsLoading(false)
        }
    }

    const login = async (
        data: LoginRequest
    ) => {
        setIsLoading(true)
        setError(null)

        try {
            const response =
                await authService.login(data)

            const currentUser =
                authService.getUser()

            setUser(currentUser)

            return response
        } catch (err: any) {
            const message =
                err.response?.data?.detail ||
                err.response?.data?.message ||
                'Invalid username or password'

            setError(message)

            throw err
        } finally {
            setIsLoading(false)
        }
    }

    const logout = async () => {
        await authService.logout()

        setUser(null)

        window.location.href = '/login'
    }

    return {
        user,
        isAuthenticated: !!user,
        isLoading,
        error,
        login,
        logout,
        register,
    }
}