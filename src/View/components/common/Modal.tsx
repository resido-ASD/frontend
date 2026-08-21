import { createPortal } from 'react-dom'

interface ModalProps {
  children: React.ReactNode
}

export const Modal = ({ children }: ModalProps) =>
  createPortal(
    <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md animate-in fade-in duration-200">
      {children}
    </div>,
    document.body
  )
