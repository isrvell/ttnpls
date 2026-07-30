import { MOCK_TRANSACTIONS } from '@/lib/mockData'
import { formatFCFA } from '@/lib/utils'
import { ArrowDownRight, ArrowUpRight, Filter } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export default function HistoriquePage() {
  const navigate = useNavigate()
  const transactions = MOCK_TRANSACTIONS as any[]

  const grouped = transactions.reduce((acc: any, tx) => {
    const date = tx.date
    if (!acc[date]) acc[date] = []
    acc[date].push(tx)
    return acc
  }, {})

  const sortedDates = Object.keys(grouped).sort((a, b) => new Date(b).getTime() - new Date(a).getTime())
  const totalDebits = transactions.filter(t => !t.positive).reduce((s, t) => s + Math.abs(t.amount), 0)
  const totalCredits = transactions.filter(t => t.positive).reduce((s, t) => s + t.amount, 0)

  return (
    <div className="p-4 space-y-4 animate-fade-in pb-20">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-bold text-lg text-text">Historique</h1>
          <p className="text-[10px] font-semibold uppercase tracking-wider text-text-muted">{transactions.length} transactions</p>
        </div>
        <button className="w-9 h-9 flex items-center justify-center rounded-btn border border-border bg-white text-text-secondary">
          <Filter size={18} />
        </button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-card border border-border bg-white p-4">
          <p className="text-[10px] font-semibold uppercase tracking-widest mb-1.5 flex items-center gap-1 text-success">
            <ArrowUpRight size={10} /> Contributions
          </p>
          <p className="text-xl font-bold text-text">{formatFCFA(totalCredits)}</p>
        </div>
        <div className="rounded-card border border-border bg-white p-4">
          <p className="text-[10px] font-semibold uppercase tracking-widest mb-1.5 flex items-center gap-1 text-primary">
            <ArrowDownRight size={10} /> Recus
          </p>
          <p className="text-xl font-bold text-text">{formatFCFA(Math.abs(totalDebits))}</p>
        </div>
      </div>

      {/* Grouped List */}
      <div className="space-y-5 pt-2">
        {sortedDates.map((date) => (
          <div key={date} className="animate-slide-up">
            <p className="text-[10px] font-bold uppercase tracking-widest mb-3 pb-2 text-text-muted border-b border-border">{date}</p>
            <div className="rounded-card border border-border bg-white overflow-hidden">
              {grouped[date].map((tx: any, i: number) => {
                const isPositive = tx.positive
                return (
                  <div
                    key={tx.id}
                    onClick={() => navigate(`/receipt/${tx.id}`)}
                    className={`p-4 flex items-center gap-3 transition-colors active:bg-gray-50 cursor-pointer ${i < grouped[date].length - 1 ? 'border-b border-border' : ''}`}
                  >
                    <div className="w-11 h-11 rounded-card flex items-center justify-center text-lg bg-disabled">
                      {isPositive ? '↑' : '↓'}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-sm truncate text-text">{tx.label || tx.tontineName}</p>
                      <p className="text-[11px] font-medium text-text-muted">
                        {tx.operator} · {tx.time || '00:00'}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className={`font-bold text-sm ${isPositive ? 'text-success' : 'text-primary'}`}>
                        {isPositive ? '+' : ''}{formatFCFA(Math.abs(tx.amount))}
                      </p>
                      <span className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-lg text-[9px] font-bold uppercase tracking-widest mt-1 ${
                        tx.status === 'completed' ? 'bg-success/10 text-success' : 'bg-secondary/10 text-secondary'
                      }`}>
                        {tx.status === 'completed' ? '✓ Confirme' : 'En attente'}
                      </span>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        ))}
      </div>

      <button className="btn btn-outline w-full !text-xs !py-3">
        Charger plus de transactions
      </button>
    </div>
  )
}
