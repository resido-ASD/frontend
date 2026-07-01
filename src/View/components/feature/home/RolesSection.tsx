import React from 'react'
import { roles } from '@/Domain/Constants/roles'

export const RolesSection: React.FC = () => {
  return (
    <section className="py-12 px-4">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-slate-800 mb-3">Who Is It For?</h2>
        <p className="text-slate-500 text-base max-w-xl mx-auto">
          Designed for every member of the residential community
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {roles.map((role) => (
          <div
            key={role.title}
            className="bg-white/40 backdrop-blur-md rounded-2xl p-6 shadow-3d border border-white/50 hover:scale-[1.02] transition-all duration-200"
          >
            <div
              className={`w-14 h-14 rounded-full ${role.bgColor} flex items-center justify-center mb-4`}
            >
              <role.icon size={26} className="text-white" />
            </div>
            <h3 className="text-xl font-semibold text-slate-800 mb-2">
              {role.title}
            </h3>
            <p className="text-sm text-slate-500 leading-relaxed">
              {role.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}