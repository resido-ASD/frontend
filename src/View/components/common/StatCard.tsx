import React from 'react'
import type { LucideIcon } from 'lucide-react'

interface StatCardProps {
  label: string
  value: string
  icon: LucideIcon
  accent?: 'emerald' | 'red' | 'blue' | 'amber' | 'slate'
}

const accentClasses: Record<NonNullable<StatCardProps['accent']>, string> = {
  emerald: 'stat-accent-emerald',
  red: 'stat-accent-red',
  blue: 'stat-accent-blue',
  amber: 'stat-accent-amber',
  slate: 'stat-accent-slate',
}

export const StatCard: React.FC<StatCardProps> = ({
  label,
  value,
  icon: Icon,
  accent = 'slate',
}) => {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-white/50 bg-white/40 p-4 shadow-xs backdrop-blur-md">
      <div
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${accentClasses[accent]}`}
      >
        <Icon size={20} />
      </div>

      <div className="min-w-0">
        <p className="truncate text-[11px] font-semibold text-slate-500">
          {label}
        </p>
        <p className="text-lg font-bold text-slate-800">{value}</p>
      </div>
    </div>
  )
}
