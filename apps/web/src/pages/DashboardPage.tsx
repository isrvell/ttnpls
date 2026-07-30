import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '@/stores/authStore'
import { useTontineStore } from '@/stores/tontineStore'
import { formatFCFA } from '@/lib/utils'
import {
  ChevronRight, Plus, Clock, TrendingUp, UserPlus, MessageSquare,
  Star, Handshake, Gift
} from 'lucide-react'

export default function DashboardPage() {
  const navigate = useNavigate()
  const { user } = useAuthStore()
  const { tontines } = useTontineStore()

  if (!user) return null

  const yourTurnNextId = tontines.find(t => {
    const currentOrNextCycle = t.cycles.find(c => c.cycleNumber === t.currentCycle && c.status !== 'completed')
    return currentOrNextCycle?.beneficiaryId === user.id || t.nextBeneficiary === user.name
  })?.id || ''

  return (
    <div className="px-5 pb-6 space-y-6 animate-fade-in">
      {/* Greeting */}
      <p className="text-sm font-normal text-text-muted">Bonjour, {user.name.split(' ')[0]}</p>

      {/* Balance Card */}
      <div className="bg-primary rounded-card p-6 text-white">
        <p className="text-[10px] font-medium uppercase tracking-widest text-white/50 mb-1">Solde Portefeuille</p>
        <p className="text-3xl font-bold mb-4">{formatFCFA(user.wallet)}</p>
        <div
          onClick={() => navigate('/stats')}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 cursor-pointer active:bg-white/15 transition-colors"
        >
          <TrendingUp size={12} className="text-secondary" />
          <span className="text-[10px] font-medium text-white/70">+50 000 FCFA ce mois</span>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-3">
        <button
          onClick={() => navigate('/payment/tont-001')}
          className="btn btn-primary w-full"
        >
          <Plus size={16} /> Contribuer
        </button>
        <button
          onClick={() => navigate('/tontines/create')}
          className="btn btn-outline w-full"
        >
          <UserPlus size={16} /> Nouveau
        </button>
      </div>

      {/* Prochaine Échéance */}
      <div className="space-y-3">
        <h3 className="font-semibold text-sm text-text">Prochaine échéance</h3>
        <div className="rounded-card border border-border p-4 border-l-4 border-l-secondary">
          <div className="flex items-center justify-between mb-1">
            <p className="font-semibold text-sm text-text">Amis de Cotonou</p>
            <span className="text-[10px] font-semibold text-error bg-error/8 px-2 py-0.5 rounded-full">
              Urgent
            </span>
          </div>
          <p className="text-2xl font-bold text-text mb-2">50 000 FCFA</p>
          <div className="flex items-center justify-between">
            <p className="text-xs font-normal text-text-muted flex items-center gap-1">
              <Clock size={12} /> Demain, 15 Oct
            </p>
            <button
              onClick={() => navigate('/payment/tont-001')}
              className="text-xs font-semibold text-primary active:opacity-70"
            >
              Payer maintenant
            </button>
          </div>
        </div>
      </div>

      {/* Section Header */}
      <div className="flex items-center justify-between">
        <h2 className="font-bold text-base text-text">Groupes Actifs</h2>
        <button onClick={() => navigate('/groupes')} className="text-xs font-medium text-primary flex items-center gap-0.5">
          Voir tout <ChevronRight size={14} />
        </button>
      </div>

      {/* Tontine List */}
      <div className="space-y-3">
        {tontines.map((t) => (
          <div
            key={t.id}
            onClick={() => navigate(`/tontines/${t.id}`)}
            className="rounded-card border border-border p-4 cursor-pointer active:bg-gray-50 transition-colors"
          >
            {/* Your turn badge */}
            {t.id === yourTurnNextId && (
              <div className="rounded-btn p-3 mb-3 flex items-center gap-3 bg-secondary/10">
                <span className="text-lg">🎉</span>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-text-muted">Prochain bénéficiaire</p>
                  <p className="text-sm font-semibold text-text">Paiement prévu: {formatFCFA(t.amount * t.maxMembers)}</p>
                </div>
              </div>
            )}

            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-btn bg-primary/5 flex items-center justify-center text-xs font-bold text-primary">
                  {t.name.split(' ').map(w => w[0]).join('')}
                </div>
                <div>
                  <p className="font-semibold text-sm text-text">{t.name}</p>
                  <p className="text-[11px] font-normal text-text-muted">
                    Cycle {t.currentCycle}/{t.totalCycles} · {t.frequency === 'monthly' ? 'Mensuel' : t.frequency === 'weekly' ? 'Hebdomadaire' : t.frequency === 'biweekly' ? 'Bimensuel' : t.frequency}
                  </p>
                </div>
              </div>
              <span className="text-[10px] font-medium text-success bg-success/8 px-2 py-0.5 rounded-full">
                En cours
              </span>
            </div>

            <div className="flex items-center justify-between mb-2">
              <span className="text-base font-bold text-text">
                {formatFCFA(t.amount * t.members.filter(m => m.contributionStatus === 'paid').length)}
              </span>
              <span className="text-[11px] font-normal text-text-muted">Objectif: {formatFCFA(t.amount * t.maxMembers)}</span>
            </div>

            <div className="progress-bg">
              <div className="progress-fill" style={{ width: `${t.progressPercent}%` }}></div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Links */}
      <div className="grid grid-cols-3 gap-2">
        <button
          onClick={() => navigate('/trust-score')}
          className="rounded-card border border-border p-3 flex flex-col items-center gap-2 active:bg-gray-50 transition-colors"
        >
          <Star size={18} className="text-primary" />
          <span className="text-[10px] font-medium text-text">Confiance</span>
        </button>
        <button
          onClick={() => navigate('/loans')}
          className="rounded-card border border-border p-3 flex flex-col items-center gap-2 active:bg-gray-50 transition-colors"
        >
          <Handshake size={18} className="text-primary" />
          <span className="text-[10px] font-medium text-text">Prêts</span>
        </button>
        <button
          onClick={() => navigate('/referral')}
          className="rounded-card border border-border p-3 flex flex-col items-center gap-2 active:bg-gray-50 transition-colors"
        >
          <Gift size={18} className="text-primary" />
          <span className="text-[10px] font-medium text-text">Parrainage</span>
        </button>
      </div>

      {/* Community Link */}
      <button
        onClick={() => navigate('/community')}
        className="w-full rounded-card border border-border p-4 flex items-center justify-between active:bg-gray-50 transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-btn bg-primary flex items-center justify-center">
            <MessageSquare size={18} className="text-white" />
          </div>
          <div className="text-left">
            <p className="font-semibold text-sm text-text">Mur de la Communauté</p>
            <p className="text-[11px] font-normal text-text-muted">Découvrez les réussites OneHand</p>
          </div>
        </div>
        <ChevronRight size={16} className="text-text-muted" />
      </button>
    </div>
  )
}
