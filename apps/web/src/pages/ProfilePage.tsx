import { useAuthStore } from '@/stores/authStore'
import { useThemeStore } from '@/stores/themeStore'
import {
  Shield, CheckCircle2, LogOut, ChevronRight,
  Phone, HelpCircle, Bell, Key, Sun, Moon, Monitor,
  Award, TrendingUp, Star, AlertTriangle, Handshake, UserPlus, Clock
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export default function ProfilePage() {
  const { user, logout } = useAuthStore()
  const { theme, setTheme } = useThemeStore()
  const navigate = useNavigate()

  if (!user) return null

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const themes = [
    { id: 'light' as const, icon: Sun, label: 'Clair' },
    { id: 'dark' as const, icon: Moon, label: 'Sombre' },
    { id: 'system' as const, icon: Monitor, label: 'Auto' },
  ]

  return (
    <div className="animate-fade-in pb-24">
      {/* Profile Header */}
      <div className="pt-10 pb-14 px-5 text-center bg-primary text-white rounded-b-2xl">
        <div className="w-18 h-18 rounded-full bg-white/15 flex items-center justify-center text-xl font-bold text-white mx-auto mb-4">
          {user.name.split(' ').map(n => n[0]).join('')}
        </div>
        <h2 className="text-xl font-bold mb-1">{user.name}</h2>
        <p className="text-sm font-normal text-white/60 flex items-center justify-center gap-1.5">
          <Phone size={13} /> {user.phone}
        </p>
        <div className="mt-4 flex items-center gap-2 justify-center">
          <div className="inline-flex items-center gap-1.5 text-[10px] font-medium px-3 py-1.5 rounded-full bg-white/10 text-white/80">
            {user.kycStatus === 'verified' ? <CheckCircle2 size={12} /> : <Shield size={12} />}
            {user.kycStatus === 'verified' ? 'Vérifié' : user.kycStatus === 'pending' ? 'En attente' : 'Non Vérifié'}
          </div>
          <button
            onClick={() => navigate('/profil/edit')}
            className="text-[10px] font-medium px-3 py-1.5 rounded-full bg-white/10 text-white/80 active:bg-white/20 transition-colors"
          >
            Modifier
          </button>
        </div>
      </div>

      <div className="px-5 -mt-6 space-y-4">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-2">
          {[
            { label: 'Groupes', value: '3' },
            { label: 'Note', value: '4.8' },
            { label: 'Paiements', value: '24' },
          ].map((s) => (
            <div key={s.label} className="rounded-card border border-border bg-white p-3 text-center">
              <p className="text-lg font-bold text-text">{s.value}</p>
              <p className="text-[10px] font-medium text-text-muted">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Theme */}
        <div className="rounded-card border border-border p-4">
          <p className="text-xs font-medium text-text-muted mb-3">Thème</p>
          <div className="flex gap-2">
            {themes.map(({ id, icon: Icon, label }) => (
              <button
                key={id}
                onClick={() => setTheme(id)}
                className={`flex-1 flex flex-col items-center gap-1.5 py-3 rounded-btn text-xs font-medium transition-colors ${
                  theme === id
                    ? 'bg-primary text-white'
                    : 'bg-gray-50 text-text-muted'
                }`}
              >
                <Icon size={16} />
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Menu */}
        <div className="space-y-1">
          {[
            { icon: Key, label: 'Sécurité & PIN', to: '/profil/security' },
            { icon: Star, label: 'Score de Confiance', to: '/trust-score' },
            { icon: AlertTriangle, label: 'Pénalités', to: '/penalties' },
            { icon: Handshake, label: 'Micro-Prêts', to: '/loans' },
            { icon: UserPlus, label: 'Parrainage', to: '/referral' },
            { icon: Clock, label: 'Rappels', to: '/reminders' },
            { icon: Award, label: 'Récompenses', to: '/rewards' },
            { icon: TrendingUp, label: 'Analyses & Statistiques', to: '/stats' },
            { icon: Shield, label: 'Vérification KYC', to: '/kyc' },
            { icon: Bell, label: 'Préférences de notifications', to: '/notifications' },
            { icon: HelpCircle, label: "Aide & Support", to: '/support' },
          ].map((item) => (
            <button
              key={item.label}
              className="w-full flex items-center justify-between p-4 rounded-card active:bg-gray-50 transition-colors"
              onClick={() => item.to && navigate(item.to)}
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-btn bg-primary/5 flex items-center justify-center">
                  <item.icon size={16} strokeWidth={1.6} className="text-primary" />
                </div>
                <span className="font-medium text-sm text-text">{item.label}</span>
              </div>
              <ChevronRight size={16} className="text-text-muted" />
            </button>
          ))}
        </div>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 p-4 rounded-card border border-error/20 text-error font-semibold text-sm active:bg-error/5 transition-colors"
        >
          <LogOut size={16} />
          Déconnexion
        </button>

        <div className="text-center py-4">
          <p className="text-[10px] font-normal text-text-muted">Fièrement fait au Bénin 🇧🇯 · v1.0.0</p>
        </div>
      </div>
    </div>
  )
}
