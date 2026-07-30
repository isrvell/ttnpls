import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Gift, Award, Users, ChevronRight, Copy, Share2 } from 'lucide-react'

const BADGES = [
  { id: 1, name: 'Pionnier', icon: '🚀', desc: 'Inscrit depuis le début', unlocked: true },
  { id: 2, name: 'Régulier', icon: '⏱️', desc: '10 paiements consécutifs', unlocked: true },
  { id: 3, name: 'Ambassadeur', icon: '📢', desc: '5 amis invités', unlocked: false },
  { id: 4, name: 'Mécène', icon: '💎', desc: 'Créateur de 3 groupes', unlocked: false },
]

export default function RewardsPage() {
  const navigate = useNavigate()

  const copyRef = () => {
    navigator.clipboard.writeText('MARIAM-2026')
    alert('Code copié !')
  }

  return (
    <div className="animate-fade-in pb-20">
      {/* Header */}
      <div className="pt-10 pb-8 px-4 text-white relative overflow-hidden bg-primary">
        <div className="relative z-10">
          <button onClick={() => navigate(-1)} className="p-2 -ml-2 mb-4">
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-2xl font-bold tracking-tight">Parrainage & Récompenses</h1>
          <p className="text-xs opacity-80 mt-1 font-medium">Invitez vos proches et gagnez des badges de confiance.</p>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Referral Card */}
        <div className="bg-white rounded-card border border-border p-6 text-center space-y-4">
          <div className="w-16 h-16 rounded-card bg-secondary/10 flex items-center justify-center mx-auto text-3xl">
            🎁
          </div>
          <div>
            <h3 className="font-bold text-lg text-text">Gagnez 500 FCFA</h3>
            <p className="text-xs font-medium leading-relaxed text-text-muted">
              Pour chaque ami qui crée sa première tontine sur OneHand.
            </p>
          </div>

          <div className="flex items-center gap-2 p-3 rounded-card border-2 border-dashed border-border bg-gray-50">
            <span className="flex-1 font-mono font-bold text-primary">MARIAM-2026</span>
            <button
              onClick={copyRef}
              className="p-2 rounded-btn bg-white border border-border active:scale-90 transition-transform"
            >
              <Copy size={16} className="text-text-muted" />
            </button>
          </div>

          <button className="btn btn-primary w-full">
            <Share2 size={18} /> Partager mon lien
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white rounded-card border border-border p-4">
            <p className="text-[10px] font-bold uppercase text-text-muted mb-1">Amis invités</p>
            <p className="text-2xl font-bold text-text">12</p>
          </div>
          <div className="bg-white rounded-card border border-border p-4">
            <p className="text-[10px] font-bold uppercase text-text-muted mb-1">Gains totaux</p>
            <p className="text-2xl font-bold text-success">6 000 FCFA</p>
          </div>
        </div>

        {/* Badges */}
        <div>
          <h3 className="font-bold text-sm mb-4 flex items-center gap-2 text-text">
            <Award size={18} className="text-primary" /> Vos Badges de Confiance
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {BADGES.map((badge) => (
              <div
                key={badge.id}
                className={`bg-white rounded-card border border-border p-4 text-center transition-all ${!badge.unlocked ? 'opacity-40 grayscale' : ''}`}
              >
                <div className="text-3xl mb-2">{badge.icon}</div>
                <p className="font-bold text-xs text-text">{badge.name}</p>
                <p className="text-[9px] font-medium text-text-muted leading-tight mt-1">{badge.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Leaderboard Link */}
        <button className="bg-white rounded-card border border-border w-full p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-btn bg-primary/10 flex items-center justify-center text-primary">
              <Users size={20} />
            </div>
            <div className="text-left">
              <p className="font-bold text-sm text-text">Classement des parrains</p>
              <p className="text-[10px] font-medium text-text-muted">Voir les meilleurs ambassadeurs</p>
            </div>
          </div>
          <ChevronRight size={18} className="text-text-muted" />
        </button>
      </div>
    </div>
  )
}
