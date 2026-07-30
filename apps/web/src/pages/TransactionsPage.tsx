import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTransactionStore, type Transaction } from '@/stores/transactionStore'
import { formatFCFA, formatDate } from '@/lib/utils'
import { ArrowLeft, ArrowUpRight, ArrowDownRight, Gift, TrendingUp } from 'lucide-react'

type FilterTab = 'all' | 'in' | 'out'

const TABS: { id: FilterTab; label: string }[] = [
  { id: 'all', label: 'Tout' },
  { id: 'in', label: 'Entrees' },
  { id: 'out', label: 'Sorties' },
]

function getTransactionIcon(type: Transaction['type']) {
  switch (type) {
    case 'received':
    case 'bonus':
      return <ArrowDownRight size={18} className="text-success" />
    case 'contribution':
    case 'withdrawal':
      return <ArrowUpRight size={18} className="text-error" />
    default:
      return <TrendingUp size={18} className="text-text-muted" />
  }
}

function getTransactionIconBg(type: Transaction['type']) {
  switch (type) {
    case 'received':
      return 'bg-success/10'
    case 'bonus':
      return 'bg-secondary/10'
    case 'contribution':
      return 'bg-primary/10'
    case 'withdrawal':
      return 'bg-error/10'
    default:
      return 'bg-disabled'
  }
}

function getAmountColor(type: Transaction['type']) {
  switch (type) {
    case 'received':
    case 'bonus':
      return 'text-success'
    case 'contribution':
    case 'withdrawal':
      return 'text-error'
    default:
      return 'text-text'
  }
}

function getAmountPrefix(type: Transaction['type']) {
  switch (type) {
    case 'received':
    case 'bonus':
      return '+'
    case 'contribution':
    case 'withdrawal':
      return '-'
    default:
      return ''
  }
}

function getTypeLabel(type: Transaction['type']) {
  switch (type) {
    case 'contribution':
      return 'Contribution'
    case 'withdrawal':
      return 'Retrait'
    case 'received':
      return 'Recu'
    case 'bonus':
      return 'Bonus'
    default:
      return type
  }
}

export default function TransactionsPage() {
  const navigate = useNavigate()
  const { transactions } = useTransactionStore()
  const [activeTab, setActiveTab] = useState<FilterTab>('all')

  const filteredTransactions = transactions.filter((tx) => {
    if (activeTab === 'all') return true
    if (activeTab === 'in') return tx.type === 'received' || tx.type === 'bonus'
    if (activeTab === 'out') return tx.type === 'contribution' || tx.type === 'withdrawal'
    return true
  })

  const sortedTransactions = [...filteredTransactions].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  )

  return (
    <div className="animate-fade-in pb-24">
      {/* Header */}
      <div className="px-5 pt-8 pb-5 bg-white border-b border-border">
        <div className="flex items-center gap-3 mb-5">
          <button
            onClick={() => navigate(-1)}
            className="w-10 h-10 rounded-btn border border-border flex items-center justify-center active:bg-gray-50 transition-colors"
          >
            <ArrowLeft size={16} className="text-text" />
          </button>
          <div>
            <h1 className="text-lg font-bold text-text">Historique</h1>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-text-muted">
              {transactions.length} transactions
            </p>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 py-2.5 rounded-btn text-xs font-semibold transition-colors ${
                activeTab === tab.id
                  ? 'bg-primary text-white'
                  : 'bg-white border border-border text-text-muted'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Transaction List */}
      <div className="px-5 pt-4 space-y-2">
        {sortedTransactions.length === 0 && (
          <div className="flex flex-col items-center py-12 text-center">
            <div className="w-14 h-14 rounded-card bg-disabled flex items-center justify-center mb-3">
              <Gift size={24} className="text-text-muted" />
            </div>
            <p className="text-sm font-semibold text-text">Aucune transaction</p>
            <p className="text-xs font-normal text-text-muted mt-1">
              Les transactions de cette categorie apparaitront ici.
            </p>
          </div>
        )}

        {sortedTransactions.map((tx) => (
          <div
            key={tx.id}
            className="rounded-card border border-border bg-white p-4 flex items-center gap-3 active:bg-gray-50 transition-colors"
          >
            {/* Icon */}
            <div className={`w-11 h-11 rounded-card flex items-center justify-center ${getTransactionIconBg(tx.type)}`}>
              {tx.type === 'bonus' ? (
                <Gift size={18} className="text-secondary" />
              ) : (
                getTransactionIcon(tx.type)
              )}
            </div>

            {/* Details */}
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-sm text-text truncate">{tx.description}</p>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-[10px] font-medium text-text-muted">
                  {formatDate(tx.date, { day: 'numeric', month: 'short', year: undefined })}
                </span>
                <span className="w-1 h-1 rounded-full bg-border"></span>
                <span className="text-[10px] font-medium text-text-muted">{getTypeLabel(tx.type)}</span>
              </div>
            </div>

            {/* Amount */}
            <div className="text-right flex-shrink-0">
              <p className={`font-bold text-sm ${getAmountColor(tx.type)}`}>
                {getAmountPrefix(tx.type)}{formatFCFA(tx.amount)}
              </p>
              <span className={`inline-flex items-center px-1.5 py-0.5 rounded-lg text-[9px] font-bold uppercase tracking-widest mt-1 ${
                tx.status === 'completed'
                  ? 'bg-success/10 text-success'
                  : tx.status === 'pending'
                  ? 'bg-secondary/10 text-secondary'
                  : 'bg-error/10 text-error'
              }`}>
                {tx.status === 'completed' ? 'Confirme' : tx.status === 'pending' ? 'En attente' : 'Echoue'}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
