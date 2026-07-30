import { useNavigate } from 'react-router-dom'
import { useTontineStore } from '@/stores/tontineStore'
import { useAuthStore } from '@/stores/authStore'
import { formatFCFA } from '@/lib/utils'
import { Plus, Search } from 'lucide-react'

export default function GroupesPage() {
  const navigate = useNavigate()
  const { user } = useAuthStore()
  const { tontines } = useTontineStore()

  if (!user) return null

  const freqLabel = (f: string) => {
    if (f === 'monthly') return 'Mensuel'
    if (f === 'weekly') return 'Hebdomadaire'
    if (f === 'bi-weekly') return 'Bi-hebdomadaire'
    return f
  }

  return (
    <div className="px-5 pb-24 space-y-5 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between pt-1">
        <div>
          <h1 className="font-bold text-xl text-text">Mes Groupes</h1>
          <p className="text-xs font-normal text-text-muted mt-0.5">
            {tontines.length} groupes actifs
          </p>
        </div>
        <button
          onClick={() => navigate('/tontines/create')}
          className="flex items-center gap-1.5 px-4 py-2.5 rounded-btn bg-primary text-white text-xs font-semibold active:opacity-90 transition-opacity"
        >
          <Plus size={14} /> Nouveau
        </button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted" />
        <input
          placeholder="Rechercher un groupe..."
          className="input pl-10 !h-11 text-[13px]"
        />
      </div>

      {/* Groups list */}
      <div className="space-y-3">
        {tontines.map((t) => (
          <div
            key={t.id}
            onClick={() => navigate(`/tontines/${t.id}`)}
            className="rounded-card border border-border p-4 cursor-pointer active:bg-gray-50 transition-colors"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-btn bg-primary/5 flex items-center justify-center text-xs font-bold text-primary">
                  {t.name.split(' ').map(w => w[0]).join('')}
                </div>
                <div>
                  <p className="font-semibold text-sm text-text">{t.name}</p>
                  <p className="text-[10px] font-normal text-text-muted">
                    {t.currentMembers}/{t.maxMembers} membres · {freqLabel(t.frequency)}
                  </p>
                </div>
              </div>
              <span className="text-[10px] font-medium text-success bg-success/8 px-2 py-0.5 rounded-full">
                {t.status === 'active' ? 'En cours' : t.status}
              </span>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-2 mb-3">
              <div className="rounded-btn p-3 bg-gray-50">
                <p className="text-[9px] font-medium uppercase tracking-wider text-text-muted mb-0.5">Contribution</p>
                <p className="font-semibold text-sm text-text">{formatFCFA(t.amount)}</p>
              </div>
              <div className="rounded-btn p-3 bg-gray-50">
                <p className="text-[9px] font-medium uppercase tracking-wider text-text-muted mb-0.5">Collecté</p>
                <p className="font-semibold text-sm text-text">{formatFCFA(t.totalCollected || 0)}</p>
              </div>
            </div>

            {/* Progress */}
            <div>
              <div className="flex justify-between items-end mb-1.5">
                <span className="text-[10px] font-normal text-text-muted">
                  Cycle {t.currentCycle}/{t.totalCycles}
                </span>
                <span className="text-[10px] font-semibold text-primary">{t.progressPercent}%</span>
              </div>
              <div className="progress-bg">
                <div className="progress-fill" style={{ width: `${t.progressPercent}%` }}></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
