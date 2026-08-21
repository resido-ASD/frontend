import React, { ReactNode } from 'react'
import { useUnreadConversations } from '@/View/hooks/useUnreadConversations'

interface RootLayoutProps {
  children: ReactNode
}

export const RootLayout: React.FC<RootLayoutProps> = ({ children }) => {
  useUnreadConversations()

  return (
    <div
      className="min-h-screen font-sans flex flex-col text-slate-800 bg-gradient-to-tr from-worker-content via-slate-50 via-white to-resident-content relative"
      dir="rtl"
    >
      {children}
    </div>
  )
}