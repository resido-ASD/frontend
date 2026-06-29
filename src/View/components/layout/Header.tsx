import React from 'react'
import { LogOut } from 'lucide-react'
import { Avatar } from '@/View/components/common/Avatar'
import { useAuth } from '@/View/hooks/useAuth'
import type { UserRole } from '@/Domain/Enums/UserRole'
import { RoleConfig } from '@/Domain/Enums/UserRole'

interface HeaderProps {
  role: UserRole
}

export const Header: React.FC<HeaderProps> = ({ role }) => {
  const { user, logout } = useAuth()
  const config = RoleConfig[role]

  if (!user) return null

  return (
    <header className="flex items-center justify-between px-6 py-4 md:ml-24">
      <button
        onClick={logout}
        className={`flex items-center gap-2 px-4 py-2 rounded-full ${config.mainColor} text-white text-sm font-medium transition-all hover:scale-105 active:scale-95 shadow-3d`}
      >
        <LogOut size={16} strokeWidth={2} />
        <span className="hidden sm:inline">Logout</span>
      </button>

      <div className="flex items-center gap-3">
        <div className="text-right hidden sm:block">
          <p className="text-sm font-semibold text-slate-800">
            {user.firstName} {user.lastName}
          </p>
          <p className="text-xs text-slate-500">
            {RoleConfig[user.role].label}
          </p>
        </div>
        <Avatar
          name={`${user.firstName} ${user.lastName}`}
          size="md"
          bgColor={config.contentColor}
          textColor={config.textColor}
        />
      </div>
    </header>
  )
}