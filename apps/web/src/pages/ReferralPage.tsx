import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Copy, Share2, Users, Gift } from 'lucide-react'
import { useReferralStore } from '@/stores/referralStore'
import { formatFCFA } from '@/lib/utils'
import toast from 'react-hot-toast'

export default function ReferralPage() {
  const navigate = useNavigate()
  const { referralCode, referrals, totalBonus } = useReferralStore()

  const activeCount = referrals.filter((r) => r.status === 'active').length

  const handleCopy = () => {
    navigator.clipboard.writeText(referralCode)
    toast.success('Code copié !')
  }

  const handleWhatsApp = () => {
    const message = encodeURIComponent(
      `Rejoins OneHand avec mon code de parrainage : ${referralCode} et gagne un bonus ! Télécharge l'app ici : https://onehand.app`
    )
    window.open(`https://wa.me/?text=${message}`, '_blank')
  }

  const getStatusBadge = (status: 'registered' | 'active' | 'inactive') => {
    const map = {
      registered: { label: 'Inscrit', className: 'bg-primary/10 text-primary' },
      active: { label: 'Actif', className: 'bg-success/10 text-success' },
      inactive: { label: 'Inactif', className: 'bg-gray-100 text-text-muted' },
    }
    return map[status]
  }

  return (
    <div className="animate-fade-in pb-20">
      {/* Header */}
      <div className="pt-10 pb-16 px-4 text-white relative overflow-hidden bg-primary">
        <div className="relative z-10">
          <button onClick={() => navigate(-1)} className="p-2 -ml-2 mb-4">
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-2xl font-bold tracking-tight">Parrainage</h1>
          <p className="text-xs opacity-80 mt-1 font-medium">
            Invitez vos proches et gagnez des bonus.
          </p>
        </div>
      </div>

      <div className="px-4 -mt-10 relative z-20 space-y-4">
        {/* Referral Code Card */}
        <div className="bg-white rounded-card border border-border p-5 text-center">
          <p className="text-[10px] font-bold uppercase tracking-widest text-text-muted mb-2">
            Votre code de parrainage
          </p>
          <p className="text-2xl font-bold text-primary tracking-wider mb-4">
            {referralCode}
          </p>
          <div className="flex gap-3">
            <button
              onClick={handleCopy}
              className="btn btn-primary flex-1 flex items-center justify-center gap-2 text-sm"
            >
              <Copy size={16} />
              Copier
            </button>
            <button
              onClick={handleWhatsApp}
              className="btn btn-outline flex-1 flex items-center justify-center gap-2 text-sm"
            >
              <Share2 size={16} />
              WhatsApp
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white rounded-card border border-border p-4">
            <div className="w-9 h-9 rounded-btn bg-primary/10 flex items-center justify-center mb-2">
              <Users size={18} className="text-primary" />
            </div>
            <p className="text-xl font-bold text-text">{referrals.length}</p>
            <p className="text-[10px] font-medium text-text-muted">Filleuls ({activeCount} actifs)</p>
          </div>
          <div className="bg-white rounded-card border border-border p-4">
            <div className="w-9 h-9 rounded-btn bg-secondary/10 flex items-center justify-center mb-2">
              <Gift size={18} className="text-secondary" />
            </div>
            <p className="text-xl font-bold text-text">{formatFCFA(totalBonus)}</p>
            <p className="text-[10px] font-medium text-text-muted">Bonus total gagné</p>
          </div>
        </div>

        {/* Bonus Info */}
        <div className="bg-primary/5 rounded-card p-4">
          <p className="text-xs font-semibold text-text mb-1">Comment ça marche ?</p>
          <p className="text-[11px] text-text-muted leading-relaxed">
            Gagnez <span className="font-bold text-primary">{formatFCFA(500)}</span> pour chaque filleul actif
            (ayant effectué au moins 1 contribution). Partagez votre code et cumulez vos bonus !
          </p>
        </div>

        {/* Referrals List */}
        <div>
          <p className="text-[10px] font-bold uppercase tracking-widest ml-1 text-text-muted mb-3">
            Vos filleuls ({referrals.length})
          </p>
          <div className="space-y-2">
            {referrals.map((referral) => {
              const badge = getStatusBadge(referral.status)
              return (
                <div
                  key={referral.id}
                  className="bg-white rounded-card border border-border p-4 flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold text-primary">
                      {referral.name.split(' ').map((n) => n[0]).join('')}
                    </div>
                    <div>
                      <p className="font-semibold text-sm text-text">{referral.name}</p>
                      <p className="text-[10px] text-text-muted">
                        Inscrit le {new Date(referral.joinedDate).toLocaleDateString('fr-FR')}
                      </p>
                    </div>
                  </div>
                  <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${badge.className}`}>
                    {badge.label}
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
