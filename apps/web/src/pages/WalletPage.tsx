import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '@/stores/authStore'
import { formatFCFA } from '@/lib/utils'
import { ArrowLeft, ArrowUpRight, ArrowDownRight, Wallet, ShieldCheck, CheckCircle2, Info, ChevronRight } from 'lucide-react'

type WalletAction = 'overview' | 'deposit' | 'withdraw' | 'success'

const OPERATORS = [
  { id: 'mtn',  name: 'MTN Mobile Money', color: '#FFCC00', textColor: '#000' },
  { id: 'moov', name: 'Moov Africa',      color: '#0066CC', textColor: '#fff' },
  { id: 'celtiis', name: 'Celtiis Cash',   color: '#E30613', textColor: '#fff' },
]

export default function WalletPage() {
  const navigate = useNavigate()
  const { user, updateWallet } = useAuthStore()
  const [action, setAction] = useState<WalletAction>('overview')
  const [amount, setAmount] = useState<number>(5000)
  const [phone, setPhone] = useState<string>('97 12 34 56')
  const [operator, setOperator] = useState<string>('mtn')
  const [isProcessing, setIsProcessing] = useState(false)
  const [successMsg, setSuccessMsg] = useState('')
  const [lastTxRef, setLastTxRef] = useState('')

  if (!user) return null

  const handleTransaction = async (type: 'deposit' | 'withdraw') => {
    if (amount <= 0) return
    if (type === 'withdraw' && user.wallet < amount) {
      alert('Solde insuffisant pour effectuer ce retrait !')
      return
    }

    setIsProcessing(true)
    await new Promise(r => setTimeout(r, 1500))

    const multiplier = type === 'deposit' ? 1 : -1
    updateWallet(amount * multiplier)

    const opName = OPERATORS.find(o => o.id === operator)?.name || 'Mobile Money'
    const refCode = 'OHW-' + Math.random().toString(36).slice(2, 8).toUpperCase()
    setLastTxRef(refCode)

    if (type === 'deposit') {
      setSuccessMsg(`Votre dépôt de ${formatFCFA(amount)} depuis votre compte ${opName} a bien été crédité.`)
    } else {
      setSuccessMsg(`Votre retrait de ${formatFCFA(amount)} vers le numéro +229 ${phone} (${opName}) a été traité.`)
    }

    setIsProcessing(false)
    setAction('success')
  }

  return (
    <div className="animate-fade-in pb-24 max-w-md mx-auto min-h-[100dvh] flex flex-col bg-white">
      {/* Header */}
      <div className="px-5 pt-8 pb-6 bg-primary text-white rounded-b-2xl">
        <div className="flex items-center gap-3">
          <button
            onClick={() => action !== 'overview' && action !== 'success' ? setAction('overview') : navigate('/dashboard')}
            className="w-10 h-10 rounded-btn bg-white/10 flex items-center justify-center active:bg-white/20 transition-colors"
          >
            <ArrowLeft size={16} className="text-white" />
          </button>
          <div>
            <h1 className="text-lg font-bold">Mon Portefeuille</h1>
            <p className="text-[10px] text-white/50 font-medium uppercase tracking-widest">Transactions instantanées</p>
          </div>
        </div>
      </div>

      <div className="px-5 pt-5 flex-1 flex flex-col space-y-5">
        {/* Balance Card */}
        <div className="bg-primary rounded-card p-6 text-white animate-slide-up">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-widest text-white/50 mb-1">Solde disponible</p>
              <p className="text-3xl font-bold">{formatFCFA(user.wallet)}</p>
            </div>
            <Wallet size={24} strokeWidth={1.4} className="text-white/20" />
          </div>
          <div className="flex items-center gap-2 mt-4">
            <span className="bg-white/10 px-3 py-1 rounded-full text-[10px] font-medium text-white/70">
              Virtuel
            </span>
            <span className="bg-white/5 px-3 py-1 rounded-full text-[10px] font-normal text-white/50">
              Sans frais de tontine
            </span>
          </div>
        </div>

        {/* Overview */}
        {action === 'overview' && (
          <div className="space-y-4 animate-slide-up flex-1 flex flex-col">
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => { setAction('deposit'); setAmount(5000) }}
                className="rounded-card border border-border p-5 text-center flex flex-col items-center active:bg-gray-50 transition-colors"
              >
                <div className="w-12 h-12 rounded-btn bg-primary flex items-center justify-center mb-3">
                  <ArrowUpRight size={22} className="text-white" />
                </div>
                <p className="font-semibold text-sm text-text">Dépôt</p>
                <p className="text-[10px] text-text-muted mt-0.5">Créditer via MoMo</p>
              </button>

              <button
                onClick={() => { setAction('withdraw'); setAmount(5000) }}
                className="rounded-card border border-border p-5 text-center flex flex-col items-center active:bg-gray-50 transition-colors"
              >
                <div className="w-12 h-12 rounded-btn bg-text flex items-center justify-center mb-3">
                  <ArrowDownRight size={22} className="text-white" />
                </div>
                <p className="font-semibold text-sm text-text">Retrait</p>
                <p className="text-[10px] text-text-muted mt-0.5">Transférer l'argent</p>
              </button>
            </div>

            <button
              onClick={() => navigate('/transactions')}
              className="w-full rounded-card border border-border p-4 flex items-center justify-between active:bg-gray-50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-btn bg-primary/5 flex items-center justify-center">
                  <Info size={16} className="text-primary" />
                </div>
                <span className="text-sm font-medium text-text">Historique des transactions</span>
              </div>
              <ChevronRight size={16} className="text-text-muted" />
            </button>

            <div className="flex-1" />

            <div className="rounded-card border border-border p-3 flex items-center justify-center gap-2">
              <ShieldCheck size={14} strokeWidth={1.6} className="text-success" />
              <span className="text-[10px] font-medium text-text-muted">Opérations sécurisées de bout en bout</span>
            </div>
          </div>
        )}

        {/* Deposit / Withdraw Form */}
        {(action === 'deposit' || action === 'withdraw') && (
          <div className="space-y-4 animate-slide-up">
            <h3 className="font-semibold text-sm text-text">
              {action === 'deposit' ? 'Formulaire de Dépôt' : 'Formulaire de Retrait'}
            </h3>

            {/* Operators */}
            <div className="space-y-2">
              <p className="text-xs font-medium text-text-muted">Opérateur</p>
              <div className="grid grid-cols-3 gap-2">
                {OPERATORS.map((op) => (
                  <button
                    key={op.id}
                    onClick={() => setOperator(op.id)}
                    className={`p-3 rounded-btn flex flex-col items-center text-center border-2 transition-colors ${
                      operator === op.id ? 'border-primary' : 'border-border'
                    }`}
                  >
                    <div className="w-8 h-8 rounded-btn flex items-center justify-center font-bold text-[9px] mb-1" style={{ background: op.color, color: op.textColor }}>
                      {op.id.toUpperCase().slice(0, 3)}
                    </div>
                    <span className="text-[9px] font-semibold text-text">{op.name.split(' ')[0]}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Amount */}
            <div className="space-y-2">
              <p className="text-xs font-medium text-text-muted">Montant (FCFA)</p>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(Math.max(0, parseInt(e.target.value) || 0))}
                className="input text-lg font-bold"
                placeholder="Montant"
              />
            </div>

            {/* Phone */}
            <div className="space-y-2">
              <p className="text-xs font-medium text-text-muted">Numéro (+229)</p>
              <div className="flex gap-2">
                <div className="input !w-auto flex items-center px-3 text-sm font-medium">
                  🇧🇯 +229
                </div>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="input flex-1"
                  placeholder="97 12 34 56"
                />
              </div>
            </div>

            <button
              onClick={() => handleTransaction(action)}
              disabled={isProcessing || amount < 100}
              className="btn btn-primary w-full"
            >
              {isProcessing ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                <>Valider · {formatFCFA(amount)}</>
              )}
            </button>
          </div>
        )}

        {/* Success */}
        {action === 'success' && (
          <div className="animate-slide-up flex flex-col items-center py-8 text-center space-y-6">
            <div className="w-16 h-16 rounded-card bg-success/10 flex items-center justify-center">
              <CheckCircle2 size={40} strokeWidth={1.4} className="text-success" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-text">Transaction Réussie</h2>
              <p className="text-xs text-text-muted mt-1">Référence : {lastTxRef}</p>
            </div>

            <p className="text-sm font-normal text-text-secondary leading-relaxed max-w-xs">
              {successMsg}
            </p>

            <div className="w-full rounded-card border border-border p-4 space-y-3 text-left">
              <div className="flex justify-between text-xs">
                <span className="font-normal text-text-muted">Date</span>
                <span className="font-semibold text-text">{new Date().toLocaleString('fr-BJ')}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="font-normal text-text-muted">Opérateur</span>
                <span className="font-semibold text-text">
                  {OPERATORS.find(o => o.id === operator)?.name}
                </span>
              </div>
              <div className="flex justify-between items-baseline text-xs">
                <span className="font-normal text-text-muted">Montant net</span>
                <span className="font-bold text-lg text-text">{formatFCFA(amount)}</span>
              </div>
            </div>

            <button onClick={() => setAction('overview')} className="btn btn-primary w-full">
              Retour au portefeuille
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
