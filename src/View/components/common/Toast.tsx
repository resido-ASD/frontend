import { createPortal } from 'react-dom'
import { CheckCircle2, XCircle, AlertTriangle, Info, X } from 'lucide-react'
import type { ToastMessage, ToastVariant } from '@/View/hooks/useToast'

interface VariantStyle {
  iconColor: string
  border: string
}

const VARIANT_STYLES: Record<ToastVariant, VariantStyle> = {
  success: { iconColor: 'text-emerald-600', border: 'border-emerald-200' },
  error: { iconColor: 'text-red-600', border: 'border-red-200' },
  warning: { iconColor: 'text-amber-600', border: 'border-amber-200' },
  info: { iconColor: 'text-blue-600', border: 'border-blue-200' },
}

const renderVariantIcon = (variant: ToastVariant) => {
  switch (variant) {
    case 'success':
      return <CheckCircle2 size={18} />
    case 'error':
      return <XCircle size={18} />
    case 'warning':
      return <AlertTriangle size={18} />
    case 'info':
      return <Info size={18} />
  }
}

interface ToastStackProps {
  toasts: ToastMessage[]
  onDismiss: (id: number) => void
}

export const ToastStack: React.FC<ToastStackProps> = ({ toasts, onDismiss }) => {
  if (toasts.length === 0) return null

  const stackContent = (
    <div className="fixed bottom-4 right-4 z-[999999] flex flex-col gap-2 w-full max-w-xs">
      {toasts.map((toast) => {
        const { iconColor, border } = VARIANT_STYLES[toast.variant]
        return (
          <div
            key={toast.id}
            className={`flex items-start gap-2.5 bg-white/80 backdrop-blur-xl rounded-2xl p-3.5 shadow-3d border ${border} animate-in fade-in slide-in-from-bottom-2 duration-200`}
          >
            <span className={`${iconColor} shrink-0 mt-0.5`}>
              {renderVariantIcon(toast.variant)}
            </span>
            <p className="text-xs text-slate-700 leading-relaxed flex-1">{toast.message}</p>
            <button
              type="button"
              onClick={() => onDismiss(toast.id)}
              className="text-slate-400 hover:text-slate-600 transition-colors shrink-0"
            >
              <X size={14} />
            </button>
          </div>
        )
      })}
    </div>
  )

  return createPortal(stackContent, document.body)
}