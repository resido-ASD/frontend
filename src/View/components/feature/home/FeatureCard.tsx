import React from 'react'
import type { LucideIcon } from 'lucide-react'

interface FeatureCardProps {
  icon: LucideIcon
  title: string
  description: string
}

export const FeatureCard: React.FC<FeatureCardProps> = ({
  icon: Icon,
  title,
  description,
}) => {
  return (
    <div className="bg-white/40 backdrop-blur-md rounded-2xl p-6 shadow-3d border border-white/50 hover:scale-[1.02] transition-all duration-200">
      <div className="w-12 h-12 rounded-xl bg-resident-main/10 flex items-center justify-center mb-4">
        <Icon size={24} className="text-resident-main" />
      </div>
      <h3 className="text-lg font-semibold text-slate-800 mb-2">{title}</h3>
      <p className="text-sm text-slate-500 leading-relaxed">{description}</p>
    </div>
  )
}