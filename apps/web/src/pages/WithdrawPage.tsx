import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { formatFCFA, calculateFee } from '@/lib/utils'
import { useAuthStore } from '@/stores/authStore'
import { useTransactionStore } from '@/stores/transactionStore'
import { ArrowLeft, Shield, Phone, CheckCircle2, Wallet } from 'lucide-react'

type WithdrawStep = 'operator' | 'amount' | 'confirm' | 'processing' | 'success'

const OPERATORS = [
  { id: 'mtn', name: 'MTN Mobile Money', color: '#FFCC00', textColor: '#000', desc: 'MTN Benin' },
  { id: 'moov', name: 'Moov Africa', color: '#0066CC', textColor: '#fff', desc: 'Moov Benin' },
  { id: 'celtiis', name: 'Celtiis Cash', color: '#E30613', textColor: '#fff', desc: 'Celtiis Benin' },
]

const QUICK_AMOUNTS = [1000, 2000, 5000, 10000, 20000, 50000]

export default function WithdrawPage() {
  const navigate = useNavigate()
  const { user, updateWallet } = useAuthStore()
  const { addTransaction } = useTransactionStore()

  const [step, setStep] = useState<WithdrawStep>('operator')
  const [operator, setOperator] = useState<string | null>(null)
  const [amount, setAmount] = useState<number>(5000)
  const [phone, setPhone] = useState('97 12 34 56')
  const [progress, setProgress] = useState(0)
  const [error, setError] = useState('')

  const fee = calculateFee(amount, 'withdrawal')
  const total = amount + fee
  const ref = 'OHW-2026-' + Math.random().toString(36).slice(2, 8).toUpperCase()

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
          addTransaction({
            type: 'withdrawal',
            amount: total,
            description: `Retrait vers ${OPERATORS.find(o => o.id === operator)?.name}`,
            date: new Date().toISOString(),
            status: 'completed',
            reference: ref,
          })
          setStep('success')
        }, 500)
      }
      setProgress(Math.min(p, 100))
    }, 400)
    return () => clearInterval(interval)
  }, [step])

  if (!user) return null

  const handleAmountSubmit = () => {
    setError('')
    if (amount < 1000) {
      setError('Le montant minimum de retrait est de 1 000 FCFA')
      return
    }
    if (total > user.wallet) {
      setError('Solde insuffisant pour ce retrait')
      return
    }
    setStep('confirm')
  }

  const goBack = () => {
    if (step === 'operator') navigate(-1)
    else if (step === 'amount') setStep('operator')
    else if (step === 'confirm') setStep('amount')
  }

  const processSteps = [
    { label: 'Initialisation du retrait', done: progress > 20 },
    { label: `Envoi vers ${OPERATORS.find(o => o.id === operator)?.name}`, done: progress > 55 },
    { label: 'En attente de confirmation', done: progress > 85 },
    { label: 'Transaction finalisee', done: progress >= 100 },
  ]

  return (
    <div className="animate-fade-in pb-24">
      {/* Header */}
      <div className="px-5 pt-8 pb-6 bg-primary text-white rounded-b-2xl">
        {step !== 'success' && step !== 'processing' && (
          <button
            onClick={goBack}
            className="w-10 h-10 rounded-btn bg-white/10 flex items-center justify-center mb-4 active:bg-white/20 transition-colors"
          >
            <ArrowLeft size={16} />
          </button>
        )}
        <p className="text-[10px] font-medium uppercase tracking-widest text-white/50 mb-1">Retrait securise</p>
        <h1 className="text-2xl font-bold">Retirer des fonds</h1>
        <div className="flex items-center gap-2 mt-3">
          <Wallet size={14} className="text-white/50" />
          <span className="text-sm font-medium text-white/70">Solde : {formatFCFA(user.wallet)}</span>
        </div>
      </div>

      {/* Progress steps indicator */}
      {step !== 'success' && (
        <div className="flex gap-2 px-5 pt-4">
          {['operator', 'amount', 'confirm', 'processing'].map((s, i) => (
            <div
              key={s}
              className="h-1 rounded-full flex-1 transition-all duration-300"
              style={{
                background: (['operator', 'amount', 'confirm', 'processing'].indexOf(step) >= i) ? '#001adc' : '#E2E8F0',
              }}
            />
          ))}
        </div>
      )}

      <div className="px-5 pt-5 space-y-4">
        {/* STEP 1: Operator */}
        {step === 'operator' && (
          <div className="animate-slide-up space-y-4">
            <div>
              <p className="text-xs font-medium text-text-muted mb-3">Choisir l'operateur de retrait</p>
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
              onClick={() => operator && setStep('amount')}
              disabled={!operator}
              className="btn btn-primary w-full"
            >
              Continuer
            </button>
          </div>
        )}

        {/* STEP 2: Amount */}
        {step === 'amount' && (
          <div className="animate-slide-up space-y-4">
            <div className="space-y-2">
              <p className="text-xs font-medium text-text-muted">Montant du retrait (FCFA)</p>
              <input
                type="number"
                value={amount}
                onChange={(e) => { setAmount(Math.max(0, parseInt(e.target.value) || 0)); setError('') }}
                className="input text-lg font-bold"
                placeholder="Montant"
                min={1000}
              />
              <p className="text-[10px] font-normal text-text-muted">Minimum : 1 000 FCFA</p>
            </div>

            {/* Quick amounts */}
            <div className="grid grid-cols-3 gap-2">
              {QUICK_AMOUNTS.map((a) => (
                <button
                  key={a}
                  onClick={() => { setAmount(a); setError('') }}
                  className={`py-2.5 rounded-btn border text-xs font-semibold transition-colors ${
                    amount === a ? 'border-primary bg-primary/5 text-primary' : 'border-border text-text-muted'
                  }`}
                >
                  {formatFCFA(a)}
                </button>
              ))}
            </div>

            {/* Fee preview */}
            <div className="rounded-card border border-border p-4 space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className="font-normal text-text-muted">Montant</span>
                <span className="font-semibold text-text">{formatFCFA(amount)}</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="font-normal text-text-muted">Frais (1%)</span>
                <span className="font-semibold text-text">{formatFCFA(fee)}</span>
              </div>
              <div className="border-t border-border pt-2 flex justify-between items-center">
                <span className="text-sm font-bold text-text">Total debite</span>
                <span className="text-xl font-bold text-primary">{formatFCFA(total)}</span>
              </div>
            </div>

            {error && (
              <p className="text-xs font-medium text-error">{error}</p>
            )}

            <button
              onClick={handleAmountSubmit}
              className="btn btn-primary w-full"
            >
              Continuer
            </button>
          </div>
        )}

        {/* STEP 3: Confirm */}
        {step === 'confirm' && (
          <div className="animate-slide-up space-y-4">
            <div className="rounded-card border border-border p-4 space-y-3">
              <h3 className="font-semibold text-sm text-text">Verification</h3>
              {[
                ['Operateur', OPERATORS.find(o => o.id === operator)?.name],
                ['Telephone', `+229 ${phone}`],
                ['Montant', formatFCFA(amount)],
                ['Frais (1%)', formatFCFA(fee)],
              ].map(([l, v]) => (
                <div key={l!} className="flex justify-between items-center text-xs py-2 border-b border-border last:border-0">
                  <span className="font-normal text-text-muted">{l}</span>
                  <span className="font-semibold text-text">{v}</span>
                </div>
              ))}
              <div className="flex justify-between items-center pt-2">
                <span className="text-sm font-bold text-text">Total debite</span>
                <span className="text-xl font-bold text-primary">{formatFCFA(total)}</span>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-medium text-text-muted flex items-center gap-1.5">
                <Phone size={12} /> Numero de reception
              </p>
              <div className="flex gap-2">
                <div className="input !w-auto flex items-center px-3 text-sm font-medium">+229</div>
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
                Les fonds seront envoyes directement sur votre compte mobile money. Delai : quelques secondes.
              </p>
            </div>

            <button onClick={() => setStep('processing')} className="btn btn-primary w-full">
              Confirmer le retrait de {formatFCFA(total)}
            </button>
          </div>
        )}

        {/* STEP 4: Processing */}
        {step === 'processing' && (
          <div className="animate-fade-in flex flex-col items-center py-8 gap-6">
            <div className="relative">
              <div className="w-24 h-24 rounded-full border-4 border-disabled border-t-primary animate-spin"></div>
              <div className="absolute inset-0 flex items-center justify-center font-bold text-lg text-primary">
                {Math.round(progress)}%
              </div>
            </div>
            <div className="text-center">
              <h2 className="text-xl font-bold text-text mb-1">Traitement en cours...</h2>
              <p className="text-xs font-normal text-text-muted max-w-[220px]">
                Votre retrait est en cours de traitement.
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

        {/* STEP 5: Success */}
        {step === 'success' && (
          <div className="animate-slide-up flex flex-col items-center py-8 gap-5 text-center">
            <div className="w-20 h-20 rounded-card bg-success/10 flex items-center justify-center">
              <CheckCircle2 size={44} className="text-success" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-text mb-1">Retrait reussi !</h2>
              <p className="text-sm font-normal text-text-secondary max-w-xs">
                Votre retrait de <strong>{formatFCFA(amount)}</strong> a ete envoye sur votre compte {OPERATORS.find(o => o.id === operator)?.name}.
              </p>
            </div>

            <div className="w-full rounded-card border border-border p-4 text-left space-y-3">
              <p className="text-[10px] font-medium uppercase tracking-wider text-text-muted pb-2 border-b border-border">Details du retrait</p>
              {[
                ['Operateur', OPERATORS.find(o => o.id === operator)?.name],
                ['Telephone', `+229 ${phone}`],
                ['Montant envoye', formatFCFA(amount)],
                ['Frais', formatFCFA(fee)],
                ['Total debite', formatFCFA(total)],
                ['Reference', ref],
                ['Statut', 'CONFIRME'],
              ].map(([l, v]) => (
                <div key={l!} className="flex justify-between items-center text-xs">
                  <span className="font-normal text-text-muted">{l}</span>
                  <span className={`font-semibold ${l === 'Statut' ? 'text-success' : 'text-text'}`} style={{
                    fontFamily: l === 'Reference' ? 'monospace' : undefined,
                  }}>{v}</span>
                </div>
              ))}
            </div>

            <div className="space-y-2 w-full pt-2">
              <button onClick={() => navigate('/dashboard')} className="btn btn-primary w-full">
                Retour a l'accueil
              </button>
              <button onClick={() => navigate('/transactions')} className="btn btn-outline w-full">
                Voir l'historique
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
