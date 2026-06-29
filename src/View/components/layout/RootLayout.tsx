import React, { ReactNode } from 'react'

interface RootLayoutProps {
  children: ReactNode
}

export const RootLayout: React.FC<RootLayoutProps> = ({ children }) => {
  return (
    <div
      className="min-h-screen font-sans flex flex-col text-slate-800 bg-gradient-to-tr from-worker-content via-slate-50 via-white to-resident-content relative"
      dir="rtl"
    >
      {children}
    </div>
  )
}