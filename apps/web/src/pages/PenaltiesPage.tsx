import { useNavigate } from 'react-router-dom'
import { ArrowLeft, CheckCircle2, AlertTriangle } from 'lucide-react'
import { useTrustStore } from '@/stores/trustStore'
import { formatFCFA } from '@/lib/utils'

export default function PenaltiesPage() {
  const navigate = useNavigate()
  const { penalties, payPenalty } = useTrustStore()

  const activePenalties = penalties.filter((p) => p.status === 'active')
  const totalOwed = activePenalties.reduce((sum, p) => sum + p.amount, 0)

  const handlePayAll = () => {
    activePenalties.forEach((p) => payPenalty(p.id))
  }

  return (
    <div className="animate-fade-in pb-20">
      {/* Header */}
      <div className="pt-10 pb-8 px-4 text-white bg-primary">
        <div className="relative z-10">
          <button onClick={() => navigate(-1)} className="p-2 -ml-2 mb-4">
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-2xl font-bold tracking-tight">Penalites</h1>
          <p className="text-xs opacity-80 mt-1 font-medium">Retards de paiement et frais associes</p>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {activePenalties.length === 0 ? (
          /* Empty State */
          <div className="bg-white rounded-card border border-border p-10 text-center space-y-3">
            <div className="w-16 h-16 rounded-full bg-success/10 flex items-center justify-center mx-auto">
              <CheckCircle2 size={32} className="text-success" />
            </div>
            <h3 className="font-bold text-lg text-text">Aucune penalite</h3>
            <p className="text-xs font-medium text-text-muted leading-relaxed">
              Felicitations ! Vous n'avez aucune penalite en cours.
              Continuez a payer vos contributions a temps.
            </p>
          </div>
        ) : (
          <>
            {/* Summary Card */}
            <div className="bg-error/5 rounded-card border border-error/20 p-5">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-btn bg-error/10 flex items-center justify-center">
                  <AlertTriangle size={20} className="text-error" />
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase text-error">Total des penalites</p>
                  <p className="text-2xl font-bold text-error">{formatFCFA(totalOwed)}</p>
                </div>
              </div>
              <p className="text-xs font-medium text-text-muted mt-2">
                5% de la contribution par jour de retard, plafonne a 50%.
              </p>
            </div>

            {/* Penalty Cards */}
            {penalties.map((penalty) => (
              <div
                key={penalty.id}
                className={`bg-white rounded-card border p-4 space-y-3 ${
                  penalty.status === 'paid' ? 'border-success/30' : 'border-border'
                }`}
              >
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-sm text-text">{penalty.tontineName}</h4>
                  <span
                    className={`text-[10px] font-bold uppercase px-2 py-1 rounded-full ${
                      penalty.status === 'paid'
                        ? 'bg-success/10 text-success'
                        : 'bg-error/10 text-error'
                    }`}
                  >
                    {penalty.status === 'paid' ? 'Payee' : 'Active'}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <p className="text-[10px] font-medium text-text-muted">Penalite</p>
                    <p className="text-sm font-bold text-error">{formatFCFA(penalty.amount)}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-medium text-text-muted">Jours de retard</p>
                    <p className="text-sm font-bold text-text">{penalty.daysLate} jour{penalty.daysLate > 1 ? 's' : ''}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-medium text-text-muted">Contribution</p>
                    <p className="text-sm font-bold text-text">{formatFCFA(penalty.originalAmount)}</p>
                  </div>
                </div>

                {penalty.status === 'active' && (
                  <button
                    onClick={() => payPenalty(penalty.id)}
                    className="btn btn-outline w-full text-xs"
                    style={{ height: '40px' }}
                  >
                    Payer cette penalite
                  </button>
                )}
              </div>
            ))}

            {/* Pay All Button */}
            {activePenalties.length > 0 && (
              <button onClick={handlePayAll} className="btn btn-primary w-full">
                Payer toutes les penalites ({formatFCFA(totalOwed)})
              </button>
            )}
          </>
        )}
      </div>
    </div>
  )
}
