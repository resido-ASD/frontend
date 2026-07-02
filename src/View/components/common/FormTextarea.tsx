import React from 'react'
import type { FormTextareaProps } from '@/Domain/Types/FormTypes'

export const FormTextarea: React.FC<FormTextareaProps> = ({
  label,
  placeholder,
  rows = 4,
}) => {
  return (
    <div className="mb-4">
      <label className="block text-sm font-medium text-slate-700 mb-1.5">
        {label}
      </label>
      <textarea
        placeholder={placeholder}
        rows={rows}
        className="w-full px-4 py-3 rounded-xl bg-white/60 border border-white/50 focus:border-resident-main outline-none text-sm text-slate-800 placeholder-slate-400 transition-all resize-none"
      />
    </div>
  )
}