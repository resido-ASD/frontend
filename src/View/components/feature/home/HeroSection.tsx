import React from 'react'
import { Building2 } from 'lucide-react'

interface HeroSectionProps {
  onGetStarted: () => void
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onGetStarted }) => {
  return (
    <section className="flex flex-col items-center justify-center text-center min-h-[calc(100vh-80px)] px-4">
      <div className="w-20 h-20 rounded-2xl bg-resident-main flex items-center justify-center mb-6 shadow-3d">
        <Building2 size={40} className="text-white" />
      </div>

      <h1 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">
        Residential Complex
        <span className="block text-resident-main mt-1">Management System</span>
      </h1>

      <p className="text-slate-500 text-lg max-w-2xl mb-8 leading-relaxed">
        A smart platform for managing residential complexes.
        Simplify service requests, facility reservations, payment tracking,
        and communication between residents, managers, and staff.
      </p>

      <button
        onClick={onGetStarted}
        className="px-8 py-3 rounded-xl bg-resident-main text-white font-medium text-base transition-all hover:scale-105 active:scale-95 shadow-3d"
      >
        Get Started
      </button>
    </section>
  )
}