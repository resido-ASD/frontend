export interface SelectOption {
    value: string | number
    label: string
    colorClass?: string
}

interface CustomSelectProps {
    label: string
    value: string | number
    options: SelectOption[]
    placeholder?: string
    disabled?: boolean
    valueColorClass?: string
    onChange: (value: string) => void
}

export const CustomSelect: React.FC<CustomSelectProps> = ({
                                                              label,
                                                              value,
                                                              options,
                                                              placeholder = "Select...",
                                                              disabled = false,
                                                              valueColorClass = "text-slate-700",
                                                              onChange
                                                          }) => {
    return (
        <div className="flex flex-col gap-1 w-full sm:w-40 bg-white/30 p-2 rounded-xl border border-white/40 shadow-xs">
            <label className="text-[9px] font-bold text-slate-500 uppercase tracking-wider pl-0.5">
                {label}
            </label>
            <div className="relative flex items-center">
                <select
                    disabled={disabled}
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    className={`appearance-none bg-white/80 border border-slate-200/60 text-xs rounded-lg block w-full py-1.5 pl-2 pr-6 outline-none transition-all duration-150 focus:bg-white focus:ring-2 focus:ring-blue-500/20 disabled:opacity-50 disabled:cursor-not-allowed font-semibold shadow-inner cursor-pointer truncate ${valueColorClass}`}
                >
                    {placeholder && (
                        <option value="" className="text-slate-400">
                            {placeholder}
                        </option>
                    )}
                    {options.map((opt) => (
                        <option
                            key={opt.value}
                            value={opt.value}
                            className={`capitalize font-semibold ${opt.colorClass || 'text-slate-700'}`}
                        >
                            {opt.label}
                        </option>
                    ))}
                </select>
                <div className="pointer-events-none absolute right-1.5 flex items-center text-slate-400">
                    <svg className="fill-current h-3.5 w-3.5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                        <path d="M7 10l5 5 5-5H7z"/>
                    </svg>
                </div>
            </div>
        </div>
    )
}