import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface Transaction {
  id: string
  type: 'contribution' | 'withdrawal' | 'received' | 'bonus'
  amount: number
  description: string
  date: string
  status: 'completed' | 'pending' | 'failed'
  reference?: string
  tontineId?: string
  tontineName?: string
}

interface TransactionState {
  transactions: Transaction[]
  addTransaction: (tx: Omit<Transaction, 'id'>) => void
  getTransactionsByType: (type: Transaction['type']) => Transaction[]
}

const MOCK_TRANSACTIONS: Transaction[] = [
  {
    id: 'tx-001',
    type: 'contribution',
    amount: 5000,
    description: 'Contribution mensuelle - Tontine Famille',
    date: '2026-06-28T10:30:00',
    status: 'completed',
    reference: 'FDP-2026-A3K9F2',
    tontineId: 'tontine-1',
    tontineName: 'Tontine Famille',
  },
  {
    id: 'tx-002',
    type: 'received',
    amount: 25000,
    description: 'Paiement recu - Tontine Collegues',
    date: '2026-06-25T14:15:00',
    status: 'completed',
    reference: 'FDP-2026-B7M2P1',
    tontineId: 'tontine-2',
    tontineName: 'Tontine Collegues',
  },
  {
    id: 'tx-003',
    type: 'withdrawal',
    amount: 15000,
    description: 'Retrait vers MTN Mobile Money',
    date: '2026-06-22T09:45:00',
    status: 'completed',
    reference: 'OHW-2026-C4X8N5',
  },
  {
    id: 'tx-004',
    type: 'bonus',
    amount: 500,
    description: 'Bonus de parrainage - Invite acceptee',
    date: '2026-06-20T16:00:00',
    status: 'completed',
    reference: 'BON-2026-D1Q7K3',
  },
  {
    id: 'tx-005',
    type: 'contribution',
    amount: 10000,
    description: 'Contribution hebdomadaire - Tontine Amis',
    date: '2026-06-18T11:20:00',
    status: 'completed',
    reference: 'FDP-2026-E9W4J6',
    tontineId: 'tontine-3',
    tontineName: 'Tontine Amis',
  },
  {
    id: 'tx-006',
    type: 'withdrawal',
    amount: 8000,
    description: 'Retrait vers Moov Africa',
    date: '2026-06-15T08:10:00',
    status: 'pending',
    reference: 'OHW-2026-F2L5H8',
  },
]

export const useTransactionStore = create<TransactionState>()(
  persist(
    (set, get) => ({
      transactions: MOCK_TRANSACTIONS,

      addTransaction: (tx) => {
        const newTx: Transaction = {
          ...tx,
          id: 'tx-' + Math.random().toString(36).slice(2, 10),
        }
        set((state) => ({
          transactions: [newTx, ...state.transactions],
        }))
      },

      getTransactionsByType: (type) => {
        return get().transactions.filter((tx) => tx.type === type)
      },
    }),
    {
      name: 'onehand-transactions',
    }
  )
)
