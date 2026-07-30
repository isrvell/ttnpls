import { useNavigate } from 'react-router-dom'
import { Bell, Check, Clock, CreditCard, Megaphone, ArrowLeft, MoreVertical, Shield, AlertCircle } from 'lucide-react'
import { useNotificationStore, NotificationType } from '@/stores/notificationStore'

const getIcon = (type: NotificationType) => {
  switch (type) {
    case 'payment': return { icon: CreditCard, colorClass: 'text-success', bgClass: 'bg-success/10' }
    case 'security': return { icon: Shield, colorClass: 'text-secondary', bgClass: 'bg-secondary/10' }
    case 'group': return { icon: Megaphone, colorClass: 'text-primary', bgClass: 'bg-primary/10' }
    default: return { icon: Bell, colorClass: 'text-primary', bgClass: 'bg-primary/10' }
  }
}

export default function NotificationsPage() {
  const navigate = useNavigate()
  const { notifications, markAllAsRead, clearAll } = useNotificationStore()

  return (
    <div className="animate-fade-in pb-20 min-h-screen bg-white">
      {/* Header */}
      <div className="px-4 pt-6 pb-4 flex items-center justify-between sticky top-0 bg-white z-10 border-b border-border">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate(-1)} className="p-2 -ml-2 hover:bg-gray-50 rounded-full transition-colors">
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-xl font-bold text-text">Alertes</h1>
        </div>
        <div className="flex gap-4">
          <button
            onClick={markAllAsRead}
            className="text-[11px] font-bold uppercase tracking-widest hover:opacity-80 text-primary"
          >
            Tout lire
          </button>
          <button
            onClick={clearAll}
            className="text-[11px] font-bold uppercase tracking-widest text-error hover:opacity-80"
          >
            Effacer
          </button>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {notifications.length === 0 ? (
          <div className="py-20 flex flex-col items-center justify-center text-center space-y-4 opacity-40">
            <div className="w-20 h-20 rounded-full bg-disabled flex items-center justify-center">
              <Bell size={40} className="text-text-muted" />
            </div>
            <div>
              <p className="font-bold text-sm uppercase tracking-widest">Aucune alerte</p>
              <p className="text-xs font-medium">Vous etes a jour !</p>
            </div>
          </div>
        ) : (
          notifications.map((item) => {
            const { icon: Icon, colorClass, bgClass } = getIcon(item.type)
            return (
              <div
                key={item.id}
                className={`rounded-card border border-border bg-white p-4 flex gap-4 transition-all relative ${!item.isRead ? 'border-l-4 border-l-primary' : ''}`}
              >
                <div
                  className={`w-12 h-12 rounded-card flex items-center justify-center flex-shrink-0 ${bgClass} ${colorClass}`}
                >
                  <Icon size={22} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start mb-1">
                    <h4 className="font-bold text-sm truncate pr-2 text-text">
                      {item.title}
                    </h4>
                    {!item.isRead && (
                      <div className="w-2 h-2 rounded-full bg-primary mt-1.5 flex-shrink-0"></div>
                    )}
                  </div>
                  <p className="text-xs font-medium leading-relaxed mb-2 text-text-secondary">
                    {item.message}
                  </p>
                  <span className="text-[10px] font-semibold text-text-muted">
                    {item.time}
                  </span>
                </div>
                <button className="p-1 -mr-1 self-start hover:bg-gray-50 rounded-lg transition-colors">
                  <MoreVertical size={16} className="text-text-muted" />
                </button>
              </div>
            )
          })
        )}
      </div>
    </div>
  )
}
