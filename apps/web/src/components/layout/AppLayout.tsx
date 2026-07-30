import { useState, useEffect } from 'react'
import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { useAuthStore } from '@/stores/authStore'
import {
  LayoutGrid, Users, Wallet, Settings, Bell
} from 'lucide-react'
import { useNotificationStore } from '@/stores/notificationStore'

const NAV_ITEMS = [
  { to: '/dashboard',   label: 'Accueil',     icon: LayoutGrid },
  { to: '/groupes',     label: 'Groupes',     icon: Users },
  { to: '/wallet',      label: 'Wallet',      icon: Wallet },
  { to: '/profil',      label: 'Profil',      icon: Settings },
]

export default function AppLayout() {
  const { user } = useAuthStore()
  const { notifications } = useNotificationStore()
  const navigate = useNavigate()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const unreadCount = notifications.filter(n => !n.isRead).length

  if (!user) return null

  return (
    <div className="min-h-[100dvh] flex flex-col max-w-md mx-auto relative bg-white">
      {/* Top Bar */}
      <header className="px-5 pt-12 pb-5 flex items-center justify-between safe-top">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-btn bg-primary flex items-center justify-center">
            <span className="text-white font-bold text-sm">OH</span>
          </div>
          <div>
            <p className="text-[10px] font-medium uppercase tracking-widest text-text-muted">Tontine Collective</p>
            <h1 className="text-base font-bold text-text">
              One<span className="text-primary">Hand</span>
            </h1>
          </div>
        </div>

        <button
          onClick={() => navigate('/notifications')}
          className="relative w-10 h-10 flex items-center justify-center rounded-btn border border-border active:bg-gray-50 transition-colors"
        >
          <Bell size={18} strokeWidth={1.8} className="text-text-secondary" />
          {unreadCount > 0 && (
            <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-error"></span>
          )}
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-1 pb-24">
        <Outlet />
      </main>

      {/* Bottom Navigation */}
      <nav className={`fixed left-1/2 -translate-x-1/2 z-40 bg-white border border-border transition-all duration-300 ${
        scrolled
          ? 'bottom-4 w-[95%] max-w-[430px] rounded-full'
          : 'bottom-0 w-[95%] max-w-[430px] rounded-full'
      }`}>
        <div className="flex items-center justify-around px-6 py-3">
          {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className="flex flex-col items-center gap-1 flex-1"
            >
              {({ isActive }) => (
                <>
                  <div className={`w-9 h-9 rounded-btn flex items-center justify-center transition-colors ${
                    isActive ? 'bg-primary text-white' : 'text-text-muted'
                  }`}>
                    <Icon size={18} strokeWidth={isActive ? 2 : 1.6} />
                  </div>
                  <span className={`text-[10px] font-medium ${
                    isActive ? 'text-primary' : 'text-text-muted'
                  }`}>
                    {label}
                  </span>
                </>
              )}
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  )
}
