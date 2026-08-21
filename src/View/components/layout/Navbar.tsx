import { useLocation, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard,
  Wrench,
  CheckSquare,
  History,
  Home,
  Receipt,
  CalendarCheck,
  Megaphone,
  Bell,
  Users,
  Vote
} from 'lucide-react'
import { UserRole, RoleConfig } from '@/Domain/Enums/UserRole'
import { useUnpaidChargesStore } from '@/stores/unpaidCharges'
import { useUnreadMessagesStore } from '@/stores/unreadMessages'

interface NavbarProps {
  role: UserRole
}

export const Navbar: React.FC<NavbarProps> = ({ role }) => {
  const config = RoleConfig[role]
  const location = useLocation()
  const navigate = useNavigate()
  const unpaidCount = useUnpaidChargesStore((s) => s.count)
  const unreadMessages = useUnreadMessagesStore((s) => s.totalUnread)

  const getNavItems = () => {
    switch (role) {
      case UserRole.RESIDENT:
        return [
          {
            id: 'dashboard',
            label: 'Dashboard',
            icon: LayoutDashboard,
            path: '/dashboard',
          },
          {
            id: 'services',
            label: 'Services',
            icon: Wrench,
            path: '/services',
          },
          {
            id: 'charges',
            label: 'Charges',
            icon: Receipt,
            path: '/charges',
          },
          {
            id: 'reservations',
            label: 'Reservations',
            icon: CalendarCheck,
            path: '/reservations',
          },
          {
            id: 'announcements',
            label: 'Announcements',
            icon: Bell,
            path: '/announcements',
          },
          {
            id: 'polls',
            label: 'Polls',
            icon: Vote,
            path: '/polls',
          },
          {
            id: 'contacts',
            label: 'Contacts',
            icon: Users,
            path: '/contacts',
          },
        ]
      case UserRole.MANAGER:
        return [
          {
            id: 'dashboard',
            label: 'Dashboard',
            icon: LayoutDashboard,
            path: '/dashboard',
          },
          {
            id: 'services',
            label: 'Services',
            icon: Wrench,
            path: '/services',
          },
          {
            id: 'charges',
            label: 'Charges',
            icon: Receipt,
            path: '/charges',
          },
          {
            id: 'reservations',
            label: 'Reservations',
            icon: CalendarCheck,
            path: '/reservations',
          },
          {
            id: 'announcements',
            label: 'Announcements',
            icon: Megaphone,
            path: '/announcements',
          },
          {
            id: 'polls',
            label: 'Polls',
            icon: Vote,
            path: '/polls',
          },
          {
            id: 'contacts',
            label: 'Contacts',
            icon: Users,
            path: '/contacts',
          },
        ]
      case UserRole.EMPLOYEE:
        return [
          {
            id: 'dashboard',
            label: 'Dashboard',
            icon: LayoutDashboard,
            path: '/dashboard'
          },
          {
            id: 'tasks',
            label: 'My Tasks',
            icon: CheckSquare,
            path: '/tasks',
          },
          {
            id: 'history',
            label: 'History',
            icon: History,
            path: '/history',
          },
          {
            id: 'contacts',
            label: 'Contacts',
            icon: Users,
            path: '/contacts',
          },
        ]
      default:
        return []
    }
  }

  const navItems = getNavItems()
  const isActive = (path: string) => location.pathname === path

  return (
    <>
      <aside className="hidden md:flex fixed left-6 top-1/2 transform -translate-y-1/2">
        <div
          className={`${config.mainColor} rounded-full p-4 flex flex-col items-center shadow-3d transition-all`}
          style={{
            width: '76px',
            minHeight: 'fit-content',
          }}
        >
          <button
            onClick={() => navigate('/')}
            className={`w-14 h-14 rounded-full ${
              location.pathname === '/' ? config.contentColor : 'text-white'
            } ${location.pathname === '/' ? config.textColor : ''} flex items-center justify-center flex-shrink-0 transition-all hover:scale-105 active:scale-95 cursor-pointer group relative`}
            title="Home"
            aria-label="Home"
          >
            <Home size={24} strokeWidth={2} />
            <div className="absolute left-full ml-3 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
              Home
            </div>
          </button>

          <nav className="flex flex-col gap-4 mt-6">
            {navItems.map((item) => {
              const Icon = item.icon
              const active = isActive(item.path)
              return (
                <button
                  key={item.id}
                  onClick={() => navigate(item.path)}
                  className={`flex items-center justify-center w-14 h-14 rounded-full transition-all duration-200 ${
                    active ? config.contentColor : 'text-white'
                  } ${active ? config.textColor : ''} hover:scale-105 active:scale-95 cursor-pointer group relative`}
                  title={item.label}
                  aria-label={item.label}
                  style={{
                    backgroundColor: active ? undefined : 'transparent',
                  }}
                >
                  <Icon
                    size={22}
                    strokeWidth={1.8}
                    className={`transition-all ${active ? 'opacity-100' : 'opacity-80 group-hover:opacity-100'}`}
                  />
                  {item.id === 'charges' && role === UserRole.RESIDENT && unpaidCount > 0 && (
                    <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] flex items-center justify-center rounded-full bg-red-500 text-white text-[10px] font-bold leading-none px-1">
                      {unpaidCount}
                    </span>
                  )}
                  {item.id === 'contacts' && unreadMessages > 0 && (
                    <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] flex items-center justify-center rounded-full bg-red-500 text-white text-[10px] font-bold leading-none px-1">
                      {unreadMessages}
                    </span>
                  )}
                  <div className="absolute left-full ml-3 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    {item.label}
                  </div>
                </button>
              )
            })}
          </nav>
        </div>
      </aside>

      <nav className="md:hidden fixed bottom-4 left-1/2 transform -translate-x-1/2 z-40">
        <div className={`${config.mainColor} rounded-full px-2 py-1.5 flex justify-center gap-1.5 shadow-3d`}>
          <button
            onClick={() => navigate('/')}
            className={`flex items-center justify-center w-9 h-9 rounded-full transition-all duration-200 ${
              location.pathname === '/' ? config.contentColor : 'text-white'
            } ${location.pathname === '/' ? config.textColor : ''} hover:scale-110 active:scale-90 cursor-pointer`}
            aria-label="Home"
          >
            <Home size={16} strokeWidth={1.8} />
          </button>

          {navItems.map((item) => {
            const Icon = item.icon
            const active = isActive(item.path)
            return (
              <button
                key={item.id}
                onClick={() => navigate(item.path)}
                className={`relative flex items-center justify-center w-9 h-9 rounded-full transition-all duration-200 ${
                  active ? config.contentColor : 'text-white'
                } ${active ? config.textColor : ''} hover:scale-110 active:scale-90 cursor-pointer`}
                aria-label={item.label}
              >
                <Icon size={16} strokeWidth={1.8} />
                {item.id === 'charges' && role === UserRole.RESIDENT && unpaidCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] flex items-center justify-center rounded-full bg-red-500 text-white text-[10px] font-bold leading-none px-1">
                    {unpaidCount}
                  </span>
                )}
                {item.id === 'contacts' && unreadMessages > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] flex items-center justify-center rounded-full bg-red-500 text-white text-[10px] font-bold leading-none px-1">
                    {unreadMessages}
                  </span>
                )}
              </button>
            )
          })}
        </div>
      </nav>

      <div className="hidden md:block" style={{ marginLeft: '120px' }} />

    </>
  )
}