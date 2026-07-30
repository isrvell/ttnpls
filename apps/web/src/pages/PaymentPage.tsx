import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { formatFCFA } from '@/lib/utils'
import { useAuthStore } from '@/stores/authStore'
import { useTontineStore } from '@/stores/tontineStore'
import { useNotificationStore } from '@/stores/notificationStore'
import { ArrowLeft, Shield, Phone, CheckCircle2 } from 'lucide-react'

type PaymentStep = 'operator' | 'confirm' | 'processing' | 'success'

const OPERATORS = [
  { id: 'mtn',  name: 'MTN Mobile Money', color: '#FFCC00', textColor: '#000', desc: 'MTN Bénin' },
  { id: 'moov', name: 'Moov Africa',      color: '#0066CC', textColor: '#fff', desc: 'Moov Bénin' },
  { id: 'celtiis', name: 'Celtiis Cash',   color: '#E30613', textColor: '#fff', desc: 'Celtiis Bénin' },
]

export default function PaymentPage() {
  const { tontineId } = useParams<{ tontineId: string }>()
  const navigate = useNavigate()
  const { updateWallet, user } = useAuthStore()
  const { tontines, updateTontine } = useTontineStore()
  const { addNotification } = useNotificationStore()
  const tontine = tontines.find((t) => t.id === tontineId)

  const [step, setStep] = useState<PaymentStep>('operator')
  const [operator, setOperator] = useState<string | null>(null)
  const [phone, setPhone] = useState('97 12 34 56')
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (step !== 'processing') return
    let p = 0
    const interval = setInterval(() => {
      p += Math.random() * 15 + 5
      if (p >= 100) {
        p = 100
        clearInterval(interval)
        setTimeout(() => {
          updateWallet(-total)
          if (tontine && user) {
            const updatedMembers = tontine.members.map(m =>
              m.userId === user.id ? { ...m, contributionStatus: 'paid' as const } : m
            )
            updateTontine(tontine.id, { members: updatedMembers })
            addNotification({
              type: 'payment',
              title: 'Paiement confirmé',
              message: `Votre contribution de ${formatFCFA(tontine.amount)} à "${tontine.name}" a été reçue.`
            })
          }
          setStep('success')
        }, 500)
      }
      setProgress(Math.min(p, 100))
    }, 400)
    return () => clearInterval(interval)
  }, [step])

  if (!tontine) return null

  const fee = Math.round(tontine.amount * 0.025)
  const total = tontine.amount + fee
  const ref = 'FDP-2026-' + Math.random().toString(36).slice(2, 8).toUpperCase()

  const processSteps = [
    { label: 'Initialisation du paiement', done: progress > 20 },
    { label: `Envoi à ${OPERATORS.find(o => o.id === operator)?.name}`, done: progress > 55 },
    { label: 'En attente de confirmation', done: progress > 85 },
    { label: 'Mise à jour du solde', done: progress >= 100 },
  ]

  return (
    <div className="animate-fade-in pb-24">
      {/* Header */}
      <div className="px-5 pt-8 pb-6 bg-primary text-white rounded-b-2xl">
        {step !== 'success' && step !== 'processing' && (
          <button
            onClick={() => step === 'operator' ? navigate(-1) : setStep('operator')}
            className="w-10 h-10 rounded-btn bg-white/10 flex items-center justify-center mb-4 active:bg-white/20 transition-colors"
          >
            <ArrowLeft size={16} />
          </button>
        )}
        <p className="text-[10px] font-medium uppercase tracking-widest text-white/50 mb-1">Paiement sécurisé</p>
        <h1 className="text-2xl font-bold">{tontine.name}</h1>
      </div>

      {/* Progress steps */}
      {step !== 'success' && (
        <div className="flex gap-2 px-5 pt-4">
          {['operator', 'confirm', 'processing'].map((s, i) => (
            <div
              key={s}
              className="h-1 rounded-full flex-1 transition-all duration-300"
              style={{
                background: (['operator', 'confirm', 'processing'].indexOf(step) >= i) ? '#001adc' : '#E2E8F0',
              }}
            />
          ))}
        </div>
      )}

      <div className="px-5 pt-5 space-y-4">
        {/* STEP 1: Operator */}
        {step === 'operator' && (
          <div className="animate-slide-up space-y-4">
            <div className="rounded-card border border-border p-4 space-y-3">
              <h3 className="font-semibold text-sm text-text">Récapitulatif</h3>
              {[
                ['Groupe', tontine.name],
                ['Contribution', formatFCFA(tontine.amount)],
                ['Frais (2.5%)', formatFCFA(fee)],
              ].map(([l, v]) => (
                <div key={l} className="flex justify-between items-center text-xs py-2 border-b border-border last:border-0">
                  <span className="font-normal text-text-muted">{l}</span>
                  <span className="font-semibold text-text">{v}</span>
                </div>
              ))}
              <div className="flex justify-between items-center pt-2">
                <span className="text-sm font-bold text-text">Total</span>
                <span className="text-xl font-bold text-primary">{formatFCFA(total)}</span>
              </div>
            </div>

            <div>
              <p className="text-xs font-medium text-text-muted mb-3">Choisir l'opérateur</p>
              <div className="space-y-2">
                {OPERATORS.map((op) => (
                  <button
                    key={op.id}
                    onClick={() => setOperator(op.id)}
                    className={`w-full flex items-center gap-3 p-4 rounded-card border-2 transition-colors ${
                      operator === op.id ? 'border-primary' : 'border-border'
                    }`}
                  >
                    <div className="w-10 h-10 rounded-btn flex items-center justify-center text-xs font-bold" style={{ background: op.color, color: op.textColor }}>
                      {op.id.toUpperCase().slice(0, 3)}
                    </div>
                    <div className="flex-1 text-left">
                      <p className="font-semibold text-sm text-text">{op.name}</p>
                      <p className="text-[10px] font-normal text-text-muted">{op.desc}</p>
                    </div>
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      operator === op.id ? 'border-primary' : 'border-border'
                    }`}>
                      {operator === op.id && <div className="w-2.5 h-2.5 rounded-full bg-primary"></div>}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={() => operator && setStep('confirm')}
              disabled={!operator}
              className="btn btn-primary w-full"
            >
              Continuer
            </button>
          </div>
        )}

        {/* STEP 2: Confirm */}
        {step === 'confirm' && (
          <div className="animate-slide-up space-y-4">
            <div className="rounded-card border border-border p-4 space-y-3">
              <h3 className="font-semibold text-sm text-text">Vérification</h3>
              {[
                ['Groupe', tontine.name],
                ['Opérateur', OPERATORS.find(o => o.id === operator)?.name],
                ['Téléphone', `+229 ${phone}`],
                ['Contribution', formatFCFA(tontine.amount)],
                ['Frais', formatFCFA(fee)],
              ].map(([l, v]) => (
                <div key={l!} className="flex justify-between items-center text-xs py-2 border-b border-border last:border-0">
                  <span className="font-normal text-text-muted">{l}</span>
                  <span className="font-semibold text-text">{v}</span>
                </div>
              ))}
              <div className="flex justify-between items-center pt-2">
                <span className="text-sm font-bold text-text">Total</span>
                <span className="text-xl font-bold text-primary">{formatFCFA(total)}</span>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-medium text-text-muted flex items-center gap-1.5">
                <Phone size={12} /> Numéro de paiement
              </p>
              <div className="flex gap-2">
                <div className="input !w-auto flex items-center px-3 text-sm font-medium">🇧🇯 +229</div>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="input flex-1 font-semibold"
                />
              </div>
            </div>

            <div className="rounded-card border border-border p-3 flex items-start gap-3">
              <Shield size={14} strokeWidth={1.6} className="text-primary flex-shrink-0 mt-0.5" />
              <p className="text-xs font-normal text-text-secondary leading-relaxed">
                Paiement chiffré et sécurisé via Fedapay. Votre contribution est protégée.
              </p>
            </div>

            <button onClick={() => setStep('processing')} className="btn btn-primary w-full">
              Payer {formatFCFA(total)}
            </button>
          </div>
        )}

        {/* STEP 3: Processing */}
        {step === 'processing' && (
          <div className="animate-fade-in flex flex-col items-center py-8 gap-6">
            <div className="relative">
              <div className="w-24 h-24 rounded-full border-4 border-disabled border-t-primary animate-spin"></div>
              <div className="absolute inset-0 flex items-center justify-center font-bold text-lg text-primary">
                {Math.round(progress)}%
              </div>
            </div>
            <div className="text-center">
              <h2 className="text-xl font-bold text-text mb-1">Traitement en cours…</h2>
              <p className="text-xs font-normal text-text-muted max-w-[220px]">
                Un pop-up apparaîtra sur votre téléphone.
              </p>
            </div>
            <div className="w-full space-y-2">
              {processSteps.map((s, i) => (
                <div key={i} className={`rounded-card border p-3 flex items-center gap-3 transition-all duration-300 ${s.done ? 'border-primary bg-primary/3' : 'border-border opacity-50'}`}>
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center ${s.done ? 'bg-primary' : 'bg-disabled'}`}>
                    {s.done ? <CheckCircle2 size={14} className="text-white" /> : <div className="w-1.5 h-1.5 rounded-full bg-text-muted"></div>}
                  </div>
                  <span className={`text-xs font-medium ${s.done ? 'text-text' : 'text-text-muted'}`}>{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* STEP 4: Success */}
        {step === 'success' && (
          <div className="animate-slide-up flex flex-col items-center py-8 gap-5 text-center">
            <div className="w-20 h-20 rounded-card bg-success/10 flex items-center justify-center">
              <CheckCircle2 size={44} className="text-success" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-text mb-1">Paiement réussi !</h2>
              <p className="text-sm font-normal text-text-secondary max-w-xs">
                Votre contribution à <strong>{tontine.name}</strong> a été confirmée.
              </p>
            </div>

            <div className="w-full rounded-card border border-border p-4 text-left space-y-3">
              <p className="text-[10px] font-medium uppercase tracking-wider text-text-muted pb-2 border-b border-border">Détails du reçu</p>
              {[
                ['Opérateur', OPERATORS.find(o => o.id === operator)?.name],
                ['Téléphone', `+229 ${phone}`],
                ['Montant', formatFCFA(total)],
                ['Référence', ref],
                ['Statut', 'CONFIRMÉ'],
              ].map(([l, v]) => (
                <div key={l!} className="flex justify-between items-center text-xs">
                  <span className="font-normal text-text-muted">{l}</span>
                  <span className={`font-semibold ${l === 'Statut' ? 'text-success' : 'text-text'}`} style={{
                    fontFamily: l === 'Référence' ? 'monospace' : undefined,
                  }}>{v}</span>
                </div>
              ))}
            </div>

            <div className="space-y-2 w-full pt-2">
              <button onClick={() => navigate('/dashboard')} className="btn btn-primary w-full">
                Retour à l'accueil
              </button>
              <button className="btn btn-outline w-full">
                Télécharger le reçu PDF
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
