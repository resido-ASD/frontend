import {useState} from 'react'
import {useLocation} from 'react-router-dom'
import {LogOut, Wallet} from 'lucide-react'
import {Avatar} from '@/View/components/common/Avatar'
import {useAuth} from '@/View/hooks/useAuth'
import {useWallet} from '@/View/hooks/useWallet'
import {usePersonalWallet} from '@/View/hooks/usePersonalWallet'
import {formatBudget} from '@/utils/formatters'
import {WalletTopUpModal} from '@/View/components/common/WalletTopUpModal'
import type {UserRole} from '@/Domain/Enums/UserRole'
import {RoleConfig, UserRole as UserRoleEnum} from '@/Domain/Enums/UserRole'

interface HeaderProps {
    role: UserRole
}

export const Header: React.FC<HeaderProps> = ({role}) => {
    const {user, logout} = useAuth()
    const location = useLocation()
    const [isTopUpOpen, setIsTopUpOpen] = useState(false)

    const isDashboard = location.pathname === '/dashboard'
    const showWalletBadge = !isDashboard && (role === UserRoleEnum.RESIDENT || role === UserRoleEnum.MANAGER)
    const isResident = role === UserRoleEnum.RESIDENT

    const { totalBalance, wallets, refetch: refetchBuilding } = useWallet(showWalletBadge && !isResident)
    const { balance: personalBalance, refetch: refetchPersonal } = usePersonalWallet(showWalletBadge && isResident)
    const config = RoleConfig[role]

    if (!user) return null

    const currentBalance = isResident ? personalBalance : totalBalance
    const walletAmount = formatBudget(currentBalance) ?? '0'
    const firstBuildingId = wallets[0]?.buildingId

    const handleSuccess = () => {
      if (isResident) {
        void refetchPersonal()
      } else {
        void refetchBuilding()
      }
    }


    return (
        <>
            <header className="sticky top-0 z-50 flex items-center justify-between px-6 py-4 md:ml-24">
                <div
                    className="absolute inset-x-0 top-0 h-28 -z-10 backdrop-blur-md pointer-events-none transition-all"
                    style={{
                        WebkitMaskImage: 'linear-gradient(to bottom, black 0%, black 60%, transparent 100%)',
                        maskImage: 'linear-gradient(to bottom, black 0%, black 60%, transparent 100%)',
                    }}
                />
                {/* Logo */}
                <div className="flex items-center">
                    <img
                        src="src/View/assets/images/resido.png"
                        alt="Resido"
                        className="w-32 sm:w-40 h-auto aspect-[1228/302] object-contain drop-shadow-sm cursor-pointer"
                    />
                </div>

                {/* Wallet Badge */}
                <div className="flex items-center gap-3">
                    {showWalletBadge && (
                        <button
                            type="button"
                            onClick={() => setIsTopUpOpen(true)}
                            className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/60 backdrop-blur-md border border-white/70 shadow-sm hover:bg-white/80 transition-all cursor-pointer"
                            title="Click to top up wallet"
                        >
                            <Wallet size={15} className="text-emerald-600" strokeWidth={2}/>
                            <span className="text-xs font-bold text-slate-700 tabular-nums">
                      {walletAmount}
                    </span>
                        </button>
                    )}

                    {/* User Avatar and Name */}
                    <div className="flex items-center gap-2.5">
                        <Avatar
                            name={`${user.firstName} ${user.lastName}`}
                            size="md"
                            bgColor={config.mainColor}
                            textColor="text-white"
                        />
                        <div className="hidden sm:block text-left">
                            <p className="text-sm font-semibold text-slate-800 leading-tight">
                                {user.firstName} {user.lastName}
                            </p>
                            <p className="text-[11px] text-slate-500">
                                {RoleConfig[user.role].label}
                            </p>
                        </div>
                    </div>

                    {/* Logout Button */}
                    <button
                        onClick={logout}
                        className={`flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-full ${config.mainColor} text-white text-sm font-medium transition-all hover:scale-105 active:scale-95 shadow-3d ml-1`}
                        title="Logout"
                    >
                        <span className="hidden sm:inline">Logout</span>
                        <LogOut size={16} strokeWidth={2}/>
                    </button>
                </div>
            </header>

            {showWalletBadge && (
                <WalletTopUpModal
                    isOpen={isTopUpOpen}
                    variant={isResident ? 'personal' : 'building'}
                    buildingId={isResident ? undefined : firstBuildingId}
                    currentBalance={currentBalance}
                    onClose={() => setIsTopUpOpen(false)}
                    onSuccess={handleSuccess}
                />
            )}
        </>
    )
}
