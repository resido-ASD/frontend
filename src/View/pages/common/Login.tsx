import {useState} from 'react'
import {useNavigate, Link} from 'react-router-dom'
import {ArrowLeft, Eye, EyeOff} from 'lucide-react'
import {useAuth} from '@/View/hooks/useAuth'

export function Login() {
    const navigate = useNavigate()
    const {login, isLoading, error} = useAuth()

    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)
    const [validationErrors, setValidationErrors] = useState<{
        username?: string
        password?: string
    }>({})

    const validate = () => {
        const errors: { username?: string; password?: string } = {}

        if (!username.trim()) {
            errors.username = 'Username is required'
        }

        if (!password.trim()) {
            errors.password = 'Password is required'
        }

        setValidationErrors(errors)
        return Object.keys(errors).length === 0
    }

    const handleSubmit = async (e: React.MouseEvent) => {
        e.preventDefault()

        if (!validate()) return

        try {
            const response = await login({username, password})
            const role = response.user.role

            if (role === 'service_worker') {
                window.location.href = '/tasks'
            } else if (role === 'manager' && response.user.manager_approval_status === 'pending') {
                window.location.href = '/waiting-approval'
            } else {
                window.location.href = '/dashboard'
            }
        } catch {
        }
    }

    return (
        <div
            className="min-h-screen font-sans flex flex-col text-slate-800 bg-gradient-to-tr from-worker-content via-slate-50 via-white to-resident-content relative">
            <button
                onClick={() => navigate('/')}
                className="absolute top-6 left-6 flex items-center gap-2 text-slate-600 hover:text-slate-800 transition-colors"
            >
                <ArrowLeft size={20}/>
                <span className="text-sm font-medium">Back</span>
            </button>

            <div className="flex-1 flex items-center justify-center px-4 py-8">
                <div
                    className="w-full max-w-sm bg-white/40 backdrop-blur-md rounded-3xl p-8 shadow-3d border border-white/50">

                    <div className="flex justify-center mb-6">
                        <img
                            src="src/View/assets/images/resido.png"
                            alt="App Logo"
                            className="w-48 sm:w-72 h-auto aspect-[1228/302] object-contain drop-shadow-sm"
                        />
                    </div>

                    <div className="text-center mb-8">
                        <h1 className="text-2xl font-bold text-slate-800">Welcome Back</h1>
                        <p className="text-sm text-slate-500 mt-2">Sign in to your account</p>
                    </div>

                    {error && (
                        <div
                            className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-sm text-center">
                            {error}
                        </div>
                    )}

                    <div className="mb-4">
                        <label className="block text-sm font-bold text-slate-700 mb-1.5">
                            Username
                        </label>
                        <input
                            type="text"
                            value={username}
                            onChange={(e) => {
                                setUsername(e.target.value)
                                setValidationErrors((prev) => ({...prev, username: undefined}))
                            }}
                            placeholder="Enter your username"
                            className={`w-full px-4 py-3 rounded-xl bg-white/60 border ${
                                validationErrors.username
                                    ? 'border-red-400'
                                    : 'border-white/50 focus:border-resident-main'
                            } outline-none text-sm text-slate-800 placeholder-slate-400 transition-all`}
                        />
                        {validationErrors.username && (
                            <p className="mt-1 text-xs text-red-500">{validationErrors.username}</p>
                        )}
                    </div>

                    <div className="mb-6">
                        <label className="block text-sm font-bold text-slate-700 mb-1.5">
                            Password
                        </label>
                        <div className="relative">
                            <input
                                type={showPassword ? 'text' : 'password'}
                                value={password}
                                onChange={(e) => {
                                    setPassword(e.target.value)
                                    setValidationErrors((prev) => ({...prev, password: undefined}))
                                }}
                                placeholder="Enter your password"
                                className={`w-full px-4 py-3 rounded-xl bg-white/60 border ${
                                    validationErrors.password
                                        ? 'border-red-400'
                                        : 'border-white/50 focus:border-resident-main'
                                } outline-none text-sm text-slate-800 placeholder-slate-400 transition-all pr-12`}
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                            >
                                {showPassword ? <EyeOff size={18}/> : <Eye size={18}/>}
                            </button>
                        </div>
                        {validationErrors.password && (
                            <p className="mt-1 text-xs text-red-500">{validationErrors.password}</p>
                        )}
                    </div>

                    <button
                        onClick={handleSubmit}
                        disabled={isLoading}
                        className="w-full py-3 rounded-xl bg-resident-main text-white font-bold text-sm transition-all hover:scale-[1.02] active:scale-[0.98] shadow-3d disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {isLoading ? 'Signing in...' : 'Sign In'}
                    </button>

                    <p className="text-center text-sm text-slate-500 mt-6">
                        Don't have an account?{' '}
                        <Link
                            to="/register"
                            className="text-resident-main font-semibold hover:underline"
                        >
                            Sign Up
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    )
}