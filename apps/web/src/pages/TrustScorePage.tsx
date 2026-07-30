import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Lightbulb } from 'lucide-react'
import { useTrustStore } from '@/stores/trustStore'

const FACTORS = [
  { key: 'punctuality' as const, label: 'Ponctualite', weight: '40%' },
  { key: 'regularity' as const, label: 'Regularite', weight: '30%' },
  { key: 'seniority' as const, label: 'Anciennete', weight: '20%' },
  { key: 'referral' as const, label: 'Parrainage', weight: '10%' },
]

const TIPS = [
  'Payez vos contributions avant la date limite',
  'Participez regulierement a toutes les tontines',
  'Invitez des amis pour augmenter votre score de parrainage',
  'Restez actif sur la plateforme pour gagner en anciennete',
]

function CircularProgress({ score }: { score: number }) {
  const radius = 70
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (score / 100) * circumference

  return (
    <div className="relative w-48 h-48 mx-auto">
      <svg className="w-full h-full -rotate-90" viewBox="0 0 160 160">
        <circle
          cx="80"
          cy="80"
          r={radius}
          stroke="#CBD5E1"
          strokeWidth="12"
          fill="none"
        />
        <circle
          cx="80"
          cy="80"
          r={radius}
          stroke={score >= 70 ? '#22C55E' : score >= 40 ? '#ffcb18' : '#EF4444'}
          strokeWidth="12"
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-all duration-700 ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-4xl font-bold text-text">{score}</span>
        <span className="text-xs font-medium text-text-muted">/ 100</span>
      </div>
    </div>
  )
}

export default function TrustScorePage() {
  const navigate = useNavigate()
  const { trustScore } = useTrustStore()

  return (
    <div className="animate-fade-in pb-20">
      {/* Header */}
      <div className="pt-10 pb-8 px-4 text-white bg-primary">
        <div className="relative z-10">
          <button onClick={() => navigate(-1)} className="p-2 -ml-2 mb-4">
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-2xl font-bold tracking-tight">Score de Confiance</h1>
          <p className="text-xs opacity-80 mt-1 font-medium">Votre reputation sur la plateforme</p>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Score Circle */}
        <div className="bg-white rounded-card border border-border p-6">
          <CircularProgress score={trustScore.overall} />
          <p className="text-center text-sm font-medium text-text-muted mt-4">
            {trustScore.overall >= 80
              ? 'Excellent ! Vous etes un membre de confiance.'
              : trustScore.overall >= 60
              ? 'Bon score. Continuez ainsi !'
              : 'Ameliorez votre score pour debloquer plus d\'avantages.'}
          </p>
        </div>

        {/* Breakdown */}
        <div className="bg-white rounded-card border border-border p-5 space-y-4">
          <h3 className="font-bold text-sm text-text">Detail du score</h3>
          {FACTORS.map((factor) => (
            <div key={factor.key} className="space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-text">{factor.label}</span>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-medium text-text-muted">{factor.weight}</span>
                  <span className="text-xs font-bold text-text">{trustScore[factor.key]}</span>
                </div>
              </div>
              <div className="progress-bg">
                <div
                  className="progress-fill"
                  style={{ width: `${trustScore[factor.key]}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Badges */}
        <div className="bg-white rounded-card border border-border p-5">
          <h3 className="font-bold text-sm text-text mb-3">Badges obtenus</h3>
          <div className="flex flex-wrap gap-2">
            {trustScore.badges.map((badge) => (
              <span
                key={badge}
                className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-medium bg-primary/10 text-primary"
              >
                {badge}
              </span>
            ))}
          </div>
        </div>

        {/* Tips */}
        <div className="bg-white rounded-card border border-border p-5">
          <h3 className="font-bold text-sm text-text mb-3 flex items-center gap-2">
            <Lightbulb size={16} className="text-secondary" />
            Conseils pour ameliorer votre score
          </h3>
          <ul className="space-y-2">
            {TIPS.map((tip, i) => (
              <li key={i} className="flex items-start gap-2 text-xs font-medium text-text-muted">
                <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                {tip}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
