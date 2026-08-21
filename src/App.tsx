import {BrowserRouter, Routes, Route, Navigate} from 'react-router-dom'
import {Navbar} from '@/View/components/layout/Navbar'
import {Header} from '@/View/components/layout/Header'
import {RootLayout} from '@/View/components/layout/RootLayout'
import {Home} from '@/View/pages/common/Home'
import {Login} from '@/View/pages/common/Login'
import {Register} from "@/View/pages/common/Register.tsx";
import {WaitingApproval} from '@/View/pages/common/WaitingApproval'
import {Contacts} from '@/View/pages/common/Contacts'
import * as ResidentPages from '@/View/pages/resident'
import * as EmployeePages from '@/View/pages/employee'
import * as ManagerPages from '@/View/pages/manager'
import {UserRole} from '@/Domain/Enums/UserRole'
import {useAuth} from '@/View/hooks/useAuth'
import type {UserRole as UserRoleType} from '@/Domain/Enums/UserRole'

const isPendingManager = (user: ReturnType<typeof useAuth>['user']) =>
    user?.role === 'manager' && user?.managerApprovalStatus === 'pending'

export default function App() {
    const {user, isAuthenticated} = useAuth()

    const currentRole = (user?.role || 'resident') as UserRoleType
    const pending = isPendingManager(user)

    const renderRoutes = () => {
        switch (currentRole) {
            case UserRole.RESIDENT:
                return (
                    <>
                        <Route path="/dashboard" element={<ResidentPages.Dashboard/>}/>
                        <Route path="/services" element={<ResidentPages.Services/>}/>
                        <Route path="/charges" element={<ResidentPages.Charges/>}/>
                        <Route path="/reservations" element={<ResidentPages.Reservations/>}/>
                        <Route path="/announcements" element={<ResidentPages.Announcements/>}/>
                        <Route path="/polls" element={<ResidentPages.Polls/>}/>
                        <Route path="/contacts" element={<Contacts/>}/>
                    </>
                )
            case UserRole.EMPLOYEE:
                return (
                    <>
                        <Route path="/dashboard" element={<EmployeePages.Dashboard/>}/>
                        <Route path="/tasks" element={<EmployeePages.Tasks/>}/>
                        <Route path="/history" element={<EmployeePages.History/>}/>
                        <Route path="/contacts" element={<Contacts/>}/>
                    </>
                )
            case UserRole.MANAGER:
                if (pending) {
                    return (
                        <>
                            <Route path="/waiting-approval" element={<WaitingApproval/>}/>
                            <Route path="*" element={<Navigate to="/waiting-approval" replace/>}/>
                        </>
                    )
                }
                return (
                    <>
                        <Route path="/dashboard" element={<ManagerPages.Dashboard/>}/>
                        <Route path="/services" element={<ManagerPages.Services/>}/>
                        <Route path="/charges" element={<ManagerPages.Charges/>}/>
                        <Route path="/reservations" element={<ManagerPages.Reservations/>}/>
                        <Route path="/announcements" element={<ManagerPages.Announcements/>}/>
                        <Route path="/polls" element={<ManagerPages.Polls/>}/>
                        <Route path="/contacts" element={<Contacts/>}/>
                    </>
                )
            default:
                return null
        }
    }

    const HomeLayout = () => {
        if (!isAuthenticated) {
            return (
                <div className="min-h-screen font-sans flex flex-col text-slate-800 bg-gradient-to-tr from-worker-content via-slate-50 via-white to-resident-content relative" dir="rtl">
                    <main className="flex-1 w-full" dir="ltr">
                        <Home/>
                    </main>
                </div>
            )
        }

        return (
            <RootLayout>
                {!pending && <Navbar role={currentRole}/>}
                <div className="flex-1 w-full" dir="ltr">
                    {!pending && <Header role={currentRole}/>}
                    <main>
                        <Home/>
                    </main>
                </div>
            </RootLayout>
        )
    }

    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<HomeLayout/>}/>
                <Route path="/home" element={<Navigate to="/" replace/>}/>
                <Route path="/login" element={<Login/>}/>
                <Route path="/register" element={<Register/>}/>

                <Route
                    path="/*"
                    element={
                        isAuthenticated ? (
                            <RootLayout>
                                {!pending && <Navbar role={currentRole}/>}
                                <div className="flex-1 w-full" dir="ltr">
                                    {!pending && <Header role={currentRole}/>}
                                    <main>
                                        <Routes>
                                            {renderRoutes()}
                                            <Route
                                                path="*"
                                                element={
                                                    <Navigate
                                                        to={currentRole === UserRole.EMPLOYEE ? '/tasks' : '/dashboard'}
                                                        replace
                                                    />
                                                }
                                            />
                                        </Routes>
                                    </main>
                                </div>
                            </RootLayout>
                        ) : (
                            <Navigate to="/login" replace/>
                        )
                    }
                />
            </Routes>
        </BrowserRouter>
    )
}