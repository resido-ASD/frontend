import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { ArrowLeft, Eye, EyeOff } from 'lucide-react'
import { useAuth } from '@/View/hooks/useAuth'
import { useBuildingOptions } from '@/View/hooks/useBuildingOptions'

export function Register() {
    const navigate = useNavigate()
    const { register, login, isLoading, error } = useAuth()
    const { buildings, loading: buildingsLoading } = useBuildingOptions()

    const [firstName, setFirstName] = useState('')
    const [lastName, setLastName] = useState('')
    const [username, setUsername] = useState('')
    const [email, setEmail] = useState('')
    const [role, setRole] = useState<'resident' | 'manager' | 'service_worker'>('resident')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [selectedBuildingId, setSelectedBuildingId] = useState('')
    const [selectedUnitId, setSelectedUnitId] = useState('')

    const [showPassword, setShowPassword] = useState(false)
    const [validationErrors, setValidationErrors] = useState<{
        firstName?: string
        lastName?: string
        username?: string
        email?: string
        password?: string
        confirmPassword?: string
        building?: string
        unit?: string
    }>({})

    const selectedBuilding = buildings.find(b => b.id === Number(selectedBuildingId))

    useEffect(() => {
        setSelectedBuildingId('')
        setSelectedUnitId('')
    }, [role])

    const validate = () => {
        const errors: typeof validationErrors = {}

        if (!firstName.trim()) errors.firstName = 'Required'
        if (!lastName.trim()) errors.lastName = 'Required'
        if (!username.trim()) errors.username = 'Required'

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if (!email.trim()) {
            errors.email = 'Required'
        } else if (!emailRegex.test(email)) {
            errors.email = 'Invalid email'
        }

        if (!password.trim()) {
            errors.password = 'Required'
        } else if (password.length < 6) {
            errors.password = 'Min 6 chars'
        }

        if (password !== confirmPassword) {
            errors.confirmPassword = 'Mismatch'
        }

        if (role === 'resident') {
            if (!selectedBuildingId) errors.building = 'Required'
            if (!selectedUnitId) errors.unit = 'Required'
        }

        setValidationErrors(errors)
        return Object.keys(errors).length === 0
    }

    const handleSubmit = async (e: React.MouseEvent) => {
        e.preventDefault()
        if (!validate()) return
        try {
            await register({
                first_name: firstName,
                last_name: lastName,
                email: email,
                username: username,
                role: role,
                password: password,
                password_confirm: confirmPassword,
                unit_id: role === 'resident' ? Number(selectedUnitId) : undefined,
            })

            const loginResponse = await login({
                username,
                password,
            })

            const registeredRole = loginResponse.user.role

            if (registeredRole === 'resident') {
                window.location.href = '/dashboard'
                return
            }

            if (registeredRole === 'service_worker') {
                window.location.href = '/tasks'
                return
            }

            if (registeredRole === 'manager') {
                window.location.href = '/waiting-approval'
                return
            }
        } catch (err: any) {
            const fe = err.fieldErrors
            if (fe && typeof fe === 'object') {
                const pick = (v: unknown) => Array.isArray(v) ? v[0] : undefined
                setValidationErrors(prev => ({
                    ...prev,
                    firstName: pick(fe.first_name) || prev.firstName,
                    lastName: pick(fe.last_name) || prev.lastName,
                    username: pick(fe.username) || prev.username,
                    email: pick(fe.email) || prev.email,
                    password: pick(fe.password) || prev.password,
                    confirmPassword: pick(fe.password_confirm) || prev.confirmPassword,
                    unit: pick(fe.unit_id) || prev.unit,
                }))
            }
        }
    }

    const ROLE_THEMES = {
        resident: 'bg-resident-main text-resident-content font-black',
        manager: 'bg-manager-main text-manager-content font-black',
        service_worker: 'bg-worker-main text-worker-content font-black',
    }

    return (
        <div className="h-screen w-screen overflow-hidden font-sans flex flex-col text-slate-800 bg-gradient-to-tr from-worker-content via-slate-50 via-white to-resident-content relative p-4">
            <button
                onClick={() => navigate('/')}
                className="absolute top-4 left-4 flex items-center gap-2 text-slate-600 hover:text-slate-800 transition-colors z-50"
            >
                <ArrowLeft size={18} />
                <span className="text-xs font-medium">Back</span>
            </button>

            <div className="flex-1 flex items-center justify-center">
                <div className="w-full max-w-md bg-white/40 backdrop-blur-md rounded-2xl p-6 shadow-3d border border-white/50 flex flex-col gap-4">
                    {/* Logo */}
                    <div className="flex justify-center my-1">
                        <img
                            src="src/View/assets/images/resido.png"
                            alt="App Logo"
                            className="w-40 sm:w-72 h-auto aspect-[1228/302] object-contain drop-shadow-sm"
                        />
                    </div>

                    <div className="text-center">
                        <h1 className="text-xl font-bold text-slate-800">Create Account</h1>
                        <p className="text-xs text-slate-500 mt-0.5">Sign up to get started</p>
                    </div>

                    {error && (
                        <div className="p-2 rounded-xl bg-red-50 border border-red-200 text-red-600 text-xs text-center">
                            {error}
                        </div>
                    )}

                    <div className="flex flex-col gap-3">
                        <div className="grid grid-cols-2 gap-3">
                            <div>
                                <label className="block text-[11px] font-bold text-slate-600 mb-1">First Name</label>
                                <input
                                    type="text"
                                    value={firstName}
                                    onChange={(e) => {
                                        setFirstName(e.target.value)
                                        setValidationErrors(prev => ({ ...prev, firstName: undefined }))
                                    }}
                                    placeholder="Enter your first name"
                                    className={`w-full px-3 py-2 rounded-xl bg-white/60 border ${
                                        validationErrors.firstName ? 'border-red-400' : 'border-white/50 focus:border-resident-main'
                                    } outline-none text-xs text-slate-800 transition-all`}
                                />
                                {validationErrors.firstName && <p className="mt-0.5 text-[10px] text-red-500 font-semibold">{validationErrors.firstName}</p>}
                            </div>
                            <div>
                                <label className="block text-[11px] font-bold text-slate-600 mb-1">Last Name</label>
                                <input
                                    type="text"
                                    value={lastName}
                                    onChange={(e) => {
                                        setLastName(e.target.value)
                                        setValidationErrors(prev => ({ ...prev, lastName: undefined }))
                                    }}
                                    placeholder="Enter your last name"
                                    className={`w-full px-3 py-2 rounded-xl bg-white/60 border ${
                                        validationErrors.lastName ? 'border-red-400' : 'border-white/50 focus:border-resident-main'
                                    } outline-none text-xs text-slate-800 transition-all`}
                                />
                                {validationErrors.lastName && <p className="mt-0.5 text-[10px] text-red-500 font-semibold">{validationErrors.lastName}</p>}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                                <label className="block text-[11px] font-bold text-slate-600 mb-1">Username</label>
                                <input
                                    type="text"
                                    value={username}
                                    onChange={(e) => {
                                        setUsername(e.target.value)
                                        setValidationErrors(prev => ({ ...prev, username: undefined }))
                                    }}
                                    placeholder="Enter your username"
                                    className={`w-full px-3 py-2 rounded-xl bg-white/60 border ${
                                        validationErrors.username ? 'border-red-400' : 'border-white/50 focus:border-resident-main'
                                    } outline-none text-xs text-slate-800 transition-all`}
                                />
                                {validationErrors.username && <p className="mt-0.5 text-[10px] text-red-500 font-semibold">{validationErrors.username}</p>}
                            </div>
                            <div>
                                <label className="block text-[11px] font-bold text-slate-600 mb-1">Email</label>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => {
                                        setEmail(e.target.value)
                                        setValidationErrors(prev => ({ ...prev, email: undefined }))
                                    }}
                                    placeholder="email@example.com"
                                    className={`w-full px-3 py-2 rounded-xl bg-white/60 border ${
                                        validationErrors.email ? 'border-red-400' : 'border-white/50 focus:border-resident-main'
                                    } outline-none text-xs text-slate-800 transition-all`}
                                />
                                {validationErrors.email && <p className="mt-0.5 text-[10px] text-red-500 font-semibold">{validationErrors.email}</p>}
                            </div>
                        </div>

                        <div>
                            <label className="block text-[11px] font-bold text-slate-600 mb-1.5">System Role</label>
                            <div className="flex w-full bg-slate-100/80 p-1 rounded-xl border border-slate-200/50 backdrop-blur-sm">
                                <button
                                    type="button"
                                    onClick={() => setRole('resident')}
                                    className={`flex-1 py-1.5 text-xs rounded-lg transition-all duration-300 ${
                                        role === 'resident' ? ROLE_THEMES.resident : 'text-slate-600 hover:text-slate-800'
                                    }`}
                                >
                                    Resident
                                </button>
                                <div className="w-[1px] bg-slate-300 my-1 self-stretch" />
                                <button
                                    type="button"
                                    onClick={() => setRole('manager')}
                                    className={`flex-1 py-1.5 text-xs rounded-lg transition-all duration-300 ${
                                        role === 'manager' ? ROLE_THEMES.manager : 'text-slate-600 hover:text-slate-800'
                                    }`}
                                >
                                    Manager
                                </button>
                                <div className="w-[1px] bg-slate-300 my-1 self-stretch" />
                                <button
                                    type="button"
                                    onClick={() => setRole('service_worker')}
                                    className={`flex-1 py-1.5 text-xs rounded-lg transition-all duration-300 ${
                                        role === 'service_worker' ? ROLE_THEMES.service_worker : 'text-slate-600 hover:text-slate-800'
                                    }`}
                                >
                                    Worker
                                </button>
                            </div>
                        </div>

                        {role === 'resident' && (
                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="block text-[11px] font-bold text-slate-600 mb-1">Building</label>
                                    <select
                                        value={selectedBuildingId}
                                        onChange={(e) => {
                                            setSelectedBuildingId(e.target.value)
                                            setSelectedUnitId('')
                                            setValidationErrors(prev => ({ ...prev, building: undefined }))
                                        }}
                                        disabled={buildingsLoading}
                                        className={`w-full px-3 py-2 rounded-xl bg-white/60 border ${
                                            validationErrors.building ? 'border-red-400' : 'border-white/50 focus:border-resident-main'
                                        } outline-none text-xs text-slate-800 transition-all`}
                                    >
                                        <option value="">{buildingsLoading ? 'Loading...' : 'Select building'}</option>
                                        {buildings.map(b => (
                                            <option key={b.id} value={b.id}>{b.name}</option>
                                        ))}
                                    </select>
                                    {validationErrors.building && <p className="mt-0.5 text-[10px] text-red-500 font-semibold">{validationErrors.building}</p>}
                                </div>
                                <div>
                                    <label className="block text-[11px] font-bold text-slate-600 mb-1">Unit</label>
                                    <select
                                        value={selectedUnitId}
                                        onChange={(e) => {
                                            setSelectedUnitId(e.target.value)
                                            setValidationErrors(prev => ({ ...prev, unit: undefined }))
                                        }}
                                        disabled={!selectedBuildingId}
                                        className={`w-full px-3 py-2 rounded-xl bg-white/60 border ${
                                            validationErrors.unit ? 'border-red-400' : 'border-white/50 focus:border-resident-main'
                                        } outline-none text-xs text-slate-800 transition-all`}
                                    >
                                        <option value="">{selectedBuildingId ? 'Select unit' : 'Select building first'}</option>
                                        {selectedBuilding?.units.map(u => (
                                            <option key={u.id} value={u.id}>Unit {u.unit_number} - Floor {u.floor_number}</option>
                                        ))}
                                    </select>
                                    {validationErrors.unit && <p className="mt-0.5 text-[10px] text-red-500 font-semibold">{validationErrors.unit}</p>}
                                </div>
                            </div>
                        )}

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                                <label className="block text-[11px] font-bold text-slate-600 mb-1">Password</label>
                                <div className="relative">
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        value={password}
                                        onChange={(e) => {
                                            setPassword(e.target.value)
                                            setValidationErrors(prev => ({ ...prev, password: undefined }))
                                        }}
                                        placeholder="********"
                                        className={`w-full px-3 py-2 rounded-xl bg-white/60 border ${
                                            validationErrors.password ? 'border-red-400' : 'border-white/50 focus:border-resident-main'
                                        } outline-none text-xs text-slate-800 transition-all pr-9`}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                                    >
                                        {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                                    </button>
                                </div>
                                {validationErrors.password && <p className="mt-0.5 text-[10px] text-red-500 font-semibold">{validationErrors.password}</p>}
                            </div>
                            <div>
                                <label className="block text-[11px] font-bold text-slate-600 mb-1">Confirm Password</label>
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    value={confirmPassword}
                                    onChange={(e) => {
                                        setConfirmPassword(e.target.value)
                                        setValidationErrors(prev => ({ ...prev, confirmPassword: undefined }))
                                    }}
                                    placeholder="********"
                                    className={`w-full px-3 py-2 rounded-xl bg-white/60 border ${
                                        validationErrors.confirmPassword ? 'border-red-400' : 'border-white/50 focus:border-resident-main'
                                    } outline-none text-xs text-slate-800 transition-all`}
                                />
                                {validationErrors.confirmPassword && <p className="mt-0.5 text-[10px] text-red-500 font-semibold">{validationErrors.confirmPassword}</p>}
                            </div>
                        </div>
                    </div>

                    <button
                        onClick={handleSubmit}
                        disabled={isLoading}
                        className="w-full py-2.5 rounded-xl bg-resident-main text-white font-bold text-xs tracking-wider transition-all hover:scale-[1.01] active:scale-[0.99] shadow-3d disabled:opacity-50"
                    >
                        {isLoading ? 'Creating Account...' : 'Sign Up'}
                    </button>

                    <p className="text-center text-xs text-slate-500">
                        Already have an account?{' '}
                        <Link to="/login" className="text-resident-main font-semibold hover:underline">
                            Sign In
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    )
}
