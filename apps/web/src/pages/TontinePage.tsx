import { useNavigate, useParams } from 'react-router-dom'
import { useTontineStore } from '@/stores/tontineStore'
import { useAuthStore } from '@/stores/authStore'
import { MOCK_TONTINES } from '@/lib/mockData'
import { useEffect, useState } from 'react'
import { formatFCFA } from '@/lib/utils'
import {
  ArrowLeft, CreditCard, CheckCircle2, Clock, Calendar, Users, Repeat, Award,
  UserPlus, ChevronRight, Trophy, MessageCircle, Share2
} from 'lucide-react'

export default function TontinePage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { setActiveTontine, activeTontine, tontines } = useTontineStore()
  const { user } = useAuthStore()

  useEffect(() => {
    const t = tontines.find((t) => t.id === id)
    if (t) setActiveTontine(t)
  }, [id, tontines])

  const tontine = activeTontine ?? tontines.find((t) => t.id === id)
  if (!tontine) return null

  const isMyTurn = tontine.name === 'Family Savings Co'

  const freqLabel = (f: string) => {
    if (f === 'monthly') return 'Mensuel'
    if (f === 'weekly') return 'Hebdomadaire'
    if (f === 'bi-weekly' || f === 'biweekly') return 'Bi-mensuel'
    return f
  }

  const paidCount = tontine.members.filter(m => m.contributionStatus === 'paid').length
  const pendingCount = tontine.members.filter(m => m.contributionStatus === 'pending').length

  return (
    <div className="animate-fade-in pb-20">
      {/* ── Hero Header ── */}
      <div className="relative overflow-hidden px-4 pt-10 pb-8 bg-primary text-white rounded-b-3xl">
        <button
          onClick={() => navigate(-1)}
          className="w-9 h-9 rounded-btn bg-white/15 flex items-center justify-center mb-5 active:scale-95 transition-transform"
        >
          <ArrowLeft size={18} />
        </button>

        <div className="flex items-center justify-between relative">
          <div>
            <h1 className="text-2xl font-bold tracking-tight mb-1">{tontine.name}</h1>
            <div className="flex items-center gap-2">
              <span className="text-white opacity-80 text-xs font-semibold flex items-center gap-1.5">
                <Calendar size={12} /> {freqLabel(tontine.frequency)}
              </span>
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/20 text-white border border-white/20 text-[10px] font-bold uppercase tracking-widest">
                Active
              </span>
            </div>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => navigate(`/chat/${tontine.id}`)}
              className="w-10 h-10 rounded-btn bg-white/15 flex items-center justify-center active:scale-95 transition-transform"
            >
              <MessageCircle size={20} />
            </button>
            <button
              onClick={() => navigate('/share')}
              className="w-10 h-10 rounded-btn bg-white/15 flex items-center justify-center active:scale-95 transition-transform"
            >
              <Share2 size={20} />
            </button>
          </div>
        </div>

        {/* Stats inside hero */}
        <div className="grid grid-cols-2 gap-3 mt-6">
          <div className="bg-white/10 rounded-card p-4 border border-white/10">
            <p className="text-[10px] font-bold uppercase tracking-widest opacity-80 mb-1">Pot total actuel</p>
            <p className="font-bold text-xl tracking-tight">{formatFCFA(tontine.totalCollected || 0)}</p>
          </div>
          <div className="bg-white/10 rounded-card p-4 border border-white/10">
            <p className="text-[10px] font-bold uppercase tracking-widest opacity-80 mb-1">Contribution</p>
            <p className="font-bold text-xl tracking-tight">{formatFCFA(tontine.amount)}</p>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* ── Invite Button ── */}
        <button
          onClick={() => navigate(`/tontines/${tontine.id}/invite`)}
          className="btn btn-primary w-full"
        >
          <UserPlus size={18} /> Inviter un membre
        </button>

        {/* ── Admin Draft Setup ── */}
        {tontine.status === 'draft' && (
          <div className="rounded-card p-5 border border-border bg-white space-y-4">
            <p className="text-xs font-bold uppercase tracking-widest text-text">Configuration de la Tontine</p>
            <p className="text-xs font-medium opacity-80 leading-relaxed text-text">
              {tontine.orderType === 'random'
                ? "L'ordre des bénéficiaires sera déterminé de manière totalement aléatoire et transparente une fois la tontine démarrée."
                : "Vous fixerez l'ordre des bénéficiaires manuellement ou par tirage."
              }
            </p>
            {tontine.adminId === user?.id && (
              <button
                onClick={() => {
                  useTontineStore.getState().shuffleMembers(tontine.id)
                }}
                className="btn btn-primary w-full !text-xs !py-3"
              >
                {tontine.orderType === 'random' ? 'Lancer le tirage et Activer' : 'Activer la tontine'}
              </button>
            )}
          </div>
        )}

        {/* ── Admin Disbursement Control ── */}
        {tontine.status === 'active' && tontine.members.length > 0 && tontine.members.every(m => m.contributionStatus === 'paid') && (
          <div className="rounded-card p-5 bg-primary text-white space-y-4 relative overflow-hidden">
            <div className="flex items-center gap-3 relative z-10">
              <span className="text-2xl">🏆</span>
              <p className="font-bold text-sm uppercase tracking-widest">Cagnotte Collectee !</p>
            </div>
            <p className="text-xs opacity-90 font-semibold leading-relaxed relative z-10">
              Le pot total de <strong className="font-bold tracking-tight">{formatFCFA(tontine.amount * tontine.members.length)}</strong> est pret a etre verse a <strong className="font-bold">{tontine.nextBeneficiary}</strong>.
            </p>
            {tontine.adminId === user?.id && (
              <button
                onClick={() => {
                  useTontineStore.getState().advanceCycle(tontine.id)
                  alert(`Le versement de ${formatFCFA(tontine.amount * tontine.members.length)} a été effectué avec succès à ${tontine.nextBeneficiary} !`)
                }}
                className="w-full py-4 bg-white text-primary rounded-btn font-bold text-xs uppercase tracking-widest hover:scale-[1.02] active:scale-95 transition-all relative z-10"
              >
                Verser le pot & Debuter le cycle suivant
              </button>
            )}
          </div>
        )}

        {/* ── Your Turn Highlight ── */}
        {isMyTurn && (
          <div className="rounded-card p-5 bg-primary text-white relative overflow-hidden">
            <div className="flex items-center gap-3 mb-2 relative z-10">
              <span className="text-2xl">🎉</span>
              <p className="font-bold text-sm uppercase tracking-widest">Prochain beneficiaire</p>
            </div>
            <p className="text-xs opacity-90 font-semibold relative z-10">Paiement prevu : <span className="font-bold tracking-tight">{formatFCFA(tontine.amount * tontine.maxMembers)}</span></p>
          </div>
        )}

        {/* ── Rotation & Membres ── */}
        <div className="flex items-center justify-between pt-2">
          <h3 className="font-bold text-sm text-text">Rotation & Membres</h3>
          <span className="text-xs font-bold opacity-60 text-text">{tontine.members.length}/{tontine.maxMembers}</span>
        </div>

        <div className="space-y-3">
          {tontine.members.map((m, i) => {
            const isNext = m.position === tontine.currentCycle
            const statusLabel = m.contributionStatus === 'paid' ? 'Paye' : m.contributionStatus === 'pending' ? 'En attente' : 'En retard'

            return (
              <div
                key={m.id}
                className={`rounded-card p-4 flex items-center gap-4 transition-all ${
                  isNext
                    ? 'bg-primary text-white scale-[1.02]'
                    : 'bg-white border border-border text-text hover:border-primary'
                }`}
              >
                <div
                  className={`w-12 h-12 rounded-card flex items-center justify-center text-sm font-bold uppercase ${
                    isNext
                      ? 'bg-white/20 text-white'
                      : 'bg-primary text-white'
                  }`}
                >
                  {m.name.split(' ').map(w => w[0]).join('')}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-sm truncate tracking-tight">
                    {m.name}
                  </p>
                  {isNext && (
                    <p className="text-[10px] font-bold uppercase tracking-widest opacity-80 mt-1">
                      Prochain beneficiaire
                    </p>
                  )}
                </div>
                {isNext ? (
                  <Trophy size={20} className="opacity-90" />
                ) : (
                  <span
                    className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border ${
                      statusLabel === 'Paye'
                        ? 'bg-primary text-white border-primary'
                        : statusLabel === 'En retard'
                        ? 'border-primary text-primary'
                        : 'border-border opacity-60'
                    }`}
                  >
                    {statusLabel === 'Paye' && '✓ '}{statusLabel}
                  </span>
                )}
              </div>
            )
          })}
        </div>

        {/* ── Cycle Progress ── */}
        <div className="rounded-card border border-border bg-white p-5 mt-4">
          <div className="flex justify-between items-end mb-3">
            <span className="text-[10px] font-bold uppercase tracking-widest opacity-60 text-text">
              Progression du cycle {tontine.currentCycle}/{tontine.totalCycles}
            </span>
            <span className="text-[10px] font-bold text-primary">{tontine.progressPercent}%</span>
          </div>
          <div className="w-full h-2 bg-disabled rounded-full overflow-hidden">
            <div className="h-full bg-primary rounded-full transition-all" style={{ width: `${tontine.progressPercent}%` }}></div>
          </div>
        </div>

        {/* ── Infos complementaires ── */}
        <div className="space-y-3">
          {[
            { label: 'Prochaine echeance', value: tontine.nextDisbursement || '—', icon: Calendar },
            { label: 'Prochain beneficiaire', value: tontine.nextBeneficiary || '—', icon: Users },
            { label: 'Pot total potentiel', value: formatFCFA(tontine.amount * tontine.maxMembers), icon: Award },
            { label: 'Frequence', value: freqLabel(tontine.frequency), icon: Repeat },
          ].map((item) => (
            <div key={item.label} className="rounded-card border border-border bg-white p-5 flex items-center gap-4 group hover:border-primary transition-all">
              <div className="w-12 h-12 rounded-card flex items-center justify-center bg-primary text-white group-hover:scale-110 transition-transform">
                <item.icon size={20} />
              </div>
              <div className="flex-1">
                <p className="text-[10px] font-bold uppercase tracking-widest opacity-60 mb-1 text-text">{item.label}</p>
                <p className="font-bold text-sm tracking-tight text-text">{item.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* ── Actions ── */}
        <div className="space-y-2">
          <button
            onClick={() => navigate(`/payment/${tontine.id}`)}
            className="btn btn-primary w-full"
          >
            <CreditCard size={18} /> Effectuer un paiement
          </button>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => navigate(`/tontines/${tontine.id}/draw`)}
              className="btn btn-outline w-full !text-xs"
            >
              🎲 Tirage au sort
            </button>
            <button
              onClick={() => navigate(`/tontines/${tontine.id}/rules`)}
              className="btn btn-outline w-full !text-xs"
            >
              📋 Règlement
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
