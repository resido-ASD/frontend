import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Navbar } from '@/View/components/layout/Navbar'
import { RootLayout } from '@/View/components/layout/RootLayout'
import { UserRole } from '@/Domain/Enums/UserRole'

export default function App() {
  const currentRole = UserRole.RESIDENT

  return (
    <BrowserRouter>
      <RootLayout>
        <Navbar role={currentRole} />
        <main className="flex-1 w-full">
        </main>
      </RootLayout>
    </BrowserRouter>
  )
}