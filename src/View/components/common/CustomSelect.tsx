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
                                                              placeholder = "Select an option...",
                                                              disabled = false,
                                                              valueColorClass = "text-slate-700",
                                                              onChange
                                                          }) => {
    return (
        <div
            className="w-full md:w-auto flex flex-col gap-1.5 min-w-[220px] bg-white/30 p-3 rounded-xl border border-white/40 shadow-sm">
            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider pl-0.5">
                {label}
            </label>
            <div className="relative">
                <select
                    disabled={disabled}
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    className={`appearance-none bg-white/80 border border-slate-200/60 text-xs rounded-lg block w-full p-2.5 pr-8 outline-none transition-all duration-150 focus:bg-white focus:ring-4 focus:ring-blue-500/10 disabled:opacity-50 disabled:cursor-not-allowed font-semibold shadow-inner cursor-pointer ${valueColorClass}`}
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
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2.5 text-slate-400">
                    <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                        <path d="M7 10l5 5 5-5H7z"/>
                    </svg>
                </div>
            </div>
        </div>
    )
}