import React from 'react'
import type { FormSelectProps } from '@/Domain/Types/FormTypes'

export const FormSelect: React.FC<FormSelectProps> = ({
  label,
  options,
  placeholder = 'Select an option',
  required = false,
}) => {
  return (
    <div className="mb-3">
      <label className="block text-xs md:text-sm font-medium text-slate-700 mb-1">
        {label} {!required && <span className="text-slate-400">(Optional)</span>}
      </label>
      <select
        className="w-full px-3 py-2 md:px-4 md:py-3 rounded-xl bg-white/60 border border-white/50 focus:border-resident-main outline-none text-sm text-slate-800 transition-all appearance-none cursor-pointer"
      >
        <option value="" disabled selected>
          {placeholder}
        </option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  )
}