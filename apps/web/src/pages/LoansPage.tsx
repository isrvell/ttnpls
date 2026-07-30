import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Clock, CheckCircle, AlertTriangle } from 'lucide-react'
import { useLoanStore } from '@/stores/loanStore'
import { useTontineStore } from '@/stores/tontineStore'
import { formatFCFA, formatDate } from '@/lib/utils'

type Tab = 'borrow' | 'myloans'

export default function LoansPage() {
  const navigate = useNavigate()
  const { loans, requestLoan } = useLoanStore()
  const { tontines } = useTontineStore()
  const [activeTab, setActiveTab] = useState<Tab>('borrow')

  // Form state
  const [selectedTontine, setSelectedTontine] = useState(tontines[0]?.id || '')
  const [amount, setAmount] = useState('')
  const [reason, setReason] = useState('')
  const [duration, setDuration] = useState('4')

  const tontine = tontines.find((t) => t.id === selectedTontine)
  // Max loan = 80% of total contributions paid so far
  const maxLoan = tontine ? Math.round(tontine.totalCollected * 0.8) : 0
  const parsedAmount = parseInt(amount) || 0
  const interest = Math.round(parsedAmount * 0.05)
  const totalRepayment = parsedAmount + interest
  const weeklyPayment = parseInt(duration) > 0 ? Math.ceil(totalRepayment / parseInt(duration)) : 0

  const handleSubmit = () => {
    if (!parsedAmount || !reason || !tontine || parsedAmount > maxLoan) return
    requestLoan({
      borrowerId: 'user-1',
      borrowerName: 'Kofi Mensah',
      tontineId: tontine.id,
      tontineName: tontine.name,
      amount: parsedAmount,
      durationWeeks: parseInt(duration),
      reason,
    })
    setAmount('')
    setReason('')
    setDuration('4')
    setActiveTab('myloans')
  }

  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'active':
        return { label: 'En cours', icon: Clock, color: 'text-primary', bg: 'bg-primary/10' }
      case 'repaid':
        return { label: 'Remboursé', icon: CheckCircle, color: 'text-success', bg: 'bg-success/10' }
      case 'overdue':
        return { label: 'En retard', icon: AlertTriangle, color: 'text-error', bg: 'bg-error/10' }
      case 'pending':
        return { label: 'En attente', icon: Clock, color: 'text-yellow-600', bg: 'bg-yellow-50' }
      case 'approved':
        return { label: 'Approuvé', icon: CheckCircle, color: 'text-primary', bg: 'bg-primary/10' }
      default:
        return { label: status, icon: Clock, color: 'text-text-muted', bg: 'bg-gray-50' }
    }
  }

  return (
    <div className="p-4 space-y-5 animate-fade-in pb-20">
      {/* Header */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => navigate(-1)}
          className="w-9 h-9 flex items-center justify-center rounded-btn border border-border bg-white"
        >
          <ArrowLeft size={18} />
        </button>
        <div>
          <h1 className="font-bold text-lg text-text">Micro-Prets</h1>
          <p className="text-[10px] font-bold uppercase tracking-wider text-text-muted">
            Emprunter ou suivre vos prets
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 bg-gray-100 p-1 rounded-btn">
        <button
          onClick={() => setActiveTab('borrow')}
          className={`flex-1 py-2.5 text-sm font-bold rounded-btn transition-all ${
            activeTab === 'borrow'
              ? 'bg-white text-primary'
              : 'text-text-muted'
          }`}
        >
          Emprunter
        </button>
        <button
          onClick={() => setActiveTab('myloans')}
          className={`flex-1 py-2.5 text-sm font-bold rounded-btn transition-all ${
            activeTab === 'myloans'
              ? 'bg-white text-primary'
              : 'text-text-muted'
          }`}
        >
          Mes Prets
        </button>
      </div>

      {/* Emprunter Tab */}
      {activeTab === 'borrow' && (
        <div className="space-y-4">
          {/* Tontine selector */}
          <div className="bg-white rounded-card border border-border p-4">
            <p className="text-[10px] font-bold uppercase tracking-widest mb-2 text-text-muted">
              Groupe de reference
            </p>
            <select
              value={selectedTontine}
              onChange={(e) => setSelectedTontine(e.target.value)}
              className="input w-full"
            >
              {tontines.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </select>
            {tontine && (
              <p className="text-xs text-text-muted mt-2">
                Montant max empruntable : <span className="font-bold text-primary">{formatFCFA(maxLoan)}</span>
              </p>
            )}
          </div>

          {/* Amount input */}
          <div className="bg-white rounded-card border border-border p-4">
            <p className="text-[10px] font-bold uppercase tracking-widest mb-2 text-text-muted">
              Montant souhaite (FCFA)
            </p>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Ex: 50000"
              className="input w-full"
              max={maxLoan}
            />
            {parsedAmount > maxLoan && maxLoan > 0 && (
              <p className="text-xs text-error mt-1">
                Le montant depasse le maximum autorise ({formatFCFA(maxLoan)})
              </p>
            )}
          </div>

          {/* Reason */}
          <div className="bg-white rounded-card border border-border p-4">
            <p className="text-[10px] font-bold uppercase tracking-widest mb-2 text-text-muted">
              Motif de l'emprunt
            </p>
            <input
              type="text"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Ex: Frais de scolarite"
              className="input w-full"
            />
          </div>

          {/* Duration */}
          <div className="bg-white rounded-card border border-border p-4">
            <p className="text-[10px] font-bold uppercase tracking-widest mb-2 text-text-muted">
              Duree de remboursement (semaines)
            </p>
            <select
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              className="input w-full"
            >
              {[2, 3, 4, 6, 8, 10, 12].map((w) => (
                <option key={w} value={w}>
                  {w} semaines
                </option>
              ))}
            </select>
          </div>

          {/* Calculation summary */}
          {parsedAmount > 0 && (
            <div className="bg-primary/5 rounded-card border border-primary/20 p-4 space-y-2">
              <p className="text-[10px] font-bold uppercase tracking-widest text-primary">
                Resume du pret
              </p>
              <div className="flex justify-between text-sm">
                <span className="text-text-muted">Montant emprunte</span>
                <span className="font-bold text-text">{formatFCFA(parsedAmount)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-text-muted">Interet (5%)</span>
                <span className="font-bold text-text">{formatFCFA(interest)}</span>
              </div>
              <div className="h-px bg-border" />
              <div className="flex justify-between text-sm">
                <span className="text-text-muted">Total a rembourser</span>
                <span className="font-bold text-primary">{formatFCFA(totalRepayment)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-text-muted">Paiement hebdomadaire</span>
                <span className="font-bold text-text">{formatFCFA(weeklyPayment)}</span>
              </div>
            </div>
          )}

          {/* Submit button */}
          <button
            className="btn btn-primary w-full"
            onClick={handleSubmit}
            disabled={!parsedAmount || !reason || parsedAmount > maxLoan || !tontine}
          >
            Soumettre la demande
          </button>
        </div>
      )}

      {/* Mes Prets Tab */}
      {activeTab === 'myloans' && (
        <div className="space-y-3">
          {loans.length === 0 ? (
            <div className="bg-white rounded-card border border-border p-8 text-center">
              <p className="text-text-muted text-sm">Aucun pret pour le moment</p>
            </div>
          ) : (
            loans.map((loan) => {
              const statusConfig = getStatusConfig(loan.status)
              const StatusIcon = statusConfig.icon
              const progress = loan.totalDue > 0 ? Math.min((loan.amountPaid / loan.totalDue) * 100, 100) : 0

              return (
                <div
                  key={loan.id}
                  className="bg-white rounded-card border border-border p-4 space-y-3"
                >
                  {/* Top row */}
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-bold text-sm text-text">{formatFCFA(loan.amount)}</p>
                      <p className="text-[11px] text-text-muted">{loan.tontineName}</p>
                    </div>
                    <div className={`flex items-center gap-1 px-2 py-1 rounded-btn text-xs font-bold ${statusConfig.bg} ${statusConfig.color}`}>
                      <StatusIcon size={12} />
                      {statusConfig.label}
                    </div>
                  </div>

                  {/* Details */}
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <span className="text-text-muted">Interet:</span>{' '}
                      <span className="font-bold text-text">{formatFCFA(loan.interest)}</span>
                    </div>
                    <div>
                      <span className="text-text-muted">Hebdo:</span>{' '}
                      <span className="font-bold text-text">{formatFCFA(loan.weeklyPayment)}</span>
                    </div>
                    <div>
                      <span className="text-text-muted">Echeance:</span>{' '}
                      <span className="font-bold text-text">{formatDate(loan.dueDate)}</span>
                    </div>
                    <div>
                      <span className="text-text-muted">Motif:</span>{' '}
                      <span className="font-bold text-text">{loan.reason}</span>
                    </div>
                  </div>

                  {/* Progress bar */}
                  <div>
                    <div className="flex justify-between text-[11px] mb-1">
                      <span className="text-text-muted">Remboursement</span>
                      <span className="font-bold text-text">
                        {formatFCFA(loan.amountPaid)} / {formatFCFA(loan.totalDue)}
                      </span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all ${
                          loan.status === 'repaid'
                            ? 'bg-success'
                            : loan.status === 'overdue'
                            ? 'bg-error'
                            : 'bg-primary'
                        }`}
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>
                </div>
              )
            })
          )}
        </div>
      )}
    </div>
  )
}
