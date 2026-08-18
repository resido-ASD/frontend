import { useState } from 'react'
import { Wallet, Loader2, Plus } from 'lucide-react'
import { useWallet } from '@/View/hooks/useWallet'
import { usePersonalWallet } from '@/View/hooks/usePersonalWallet'
import { formatBudget } from '@/utils/formatters'
import { WalletTopUpModal } from '@/View/components/common/WalletTopUpModal'
import type { User } from '@/Domain/Entities/User'

interface WalletCardProps {
  role: User['role']
  variant?: 'building' | 'personal'
}

interface WalletTheme {
  box: string
  accentText: string
}

const THEME_MAP: Record<User['role'], WalletTheme> = {
  resident: {
    box: 'bg-resident-content/30 border-resident-content/40',
    accentText: 'text-resident-main',
  },
  manager: {
    box: 'bg-manager-content/40 border-manager-content/50',
    accentText: 'text-manager-main',
  },
  service_worker: {
    box: 'bg-worker-content/30 border-worker-content/40',
    accentText: 'text-worker-main',
  },
}

export const WalletCard: React.FC<WalletCardProps> = ({ role, variant = 'building' }) => {
  const [isTopUpOpen, setIsTopUpOpen] = useState(false)

  const buildingWallet = useWallet(variant === 'building')
  const personalWallet = usePersonalWallet(variant === 'personal')

  const theme = THEME_MAP[role]
  const isLoading = variant === 'building' ? buildingWallet.isLoading : personalWallet.isLoading
  const currentBalance = variant === 'building' ? buildingWallet.totalBalance : personalWallet.balance
  const amount = formatBudget(currentBalance) ?? '0'
  const subtitle = variant === 'building' ? 'Building balance' : 'Personal balance'
  const firstBuildingId = variant === 'building' ? buildingWallet.wallets[0]?.buildingId : undefined

  const handleSuccess = () => {
    if (variant === 'building') {
      void buildingWallet.refetch()
    } else {
      void personalWallet.refetch()
    }
  }

  return (
    <>
      <div
        className={`w-full max-w-sm rounded-2xl border backdrop-blur-sm shadow-3d p-5 transition-all duration-500 ${theme.box}`}
      >
        <div className="flex items-center justify-between mb-3">
          <span className="flex items-center gap-2">
            <span
              className={`flex items-center justify-center w-9 h-9 rounded-xl bg-white/70 shadow-sm ${theme.accentText}`}
            >
              <Wallet size={17} strokeWidth={2} />
            </span>
            <span className="text-[10px] font-black text-slate-500 uppercase tracking-wider">
              Wallet
              <span className="block text-slate-400 font-semibold normal-case tracking-normal">
                {subtitle}
              </span>
            </span>
          </span>
        </div>

        {isLoading ? (
          <div className="flex items-center gap-2 py-1.5 text-slate-500">
            <Loader2 size={16} className="animate-spin" />
            <span className="text-xs font-medium">Loading balance...</span>
          </div>
        ) : (
          <p className={`text-2xl font-black tabular-nums leading-none ${theme.accentText}`}>
            {amount}
          </p>
        )}

        {variant === 'building' && buildingWallet.wallets.length > 1 && (
          <div className="mt-4 pt-3 border-t border-white/60 space-y-1.5">
            {buildingWallet.wallets.map((wallet) => (
              <div
                key={wallet.buildingId}
                className="flex items-center justify-between gap-2 text-xs"
              >
                <span className="text-slate-600 font-medium truncate">
                  {wallet.buildingName}
                </span>
                <span className="text-slate-800 font-bold tabular-nums shrink-0">
                  {formatBudget(wallet.balance) ?? '0'}
                </span>
              </div>
            ))}
          </div>
        )}

        {!isLoading && (
          <div className="mt-4 flex gap-2">
            <button
              type="button"
              onClick={() => setIsTopUpOpen(true)}
              className="w-full flex items-center justify-center gap-1.5 py-2 rounded-xl bg-white/50 hover:bg-white/70 border border-white/40 text-xs font-semibold text-slate-600 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <Plus size={13} />
              Top up
            </button>
          </div>
        )}
      </div>

      <WalletTopUpModal
        isOpen={isTopUpOpen}
        variant={variant}
        buildingId={firstBuildingId}
        currentBalance={currentBalance}
        onClose={() => setIsTopUpOpen(false)}
        onSuccess={handleSuccess}
      />
    </>
  )
}
