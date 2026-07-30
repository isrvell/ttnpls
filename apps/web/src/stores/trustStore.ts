import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface TrustScore {
  overall: number
  punctuality: number
  regularity: number
  seniority: number
  referral: number
  badges: string[]
}

export interface Penalty {
  id: string
  tontineId: string
  tontineName: string
  amount: number
  daysLate: number
  originalAmount: number
  status: 'active' | 'paid'
}

interface TrustState {
  trustScore: TrustScore
  penalties: Penalty[]
  updateScore: (score: Partial<TrustScore>) => void
  addPenalty: (penalty: Penalty) => void
  payPenalty: (id: string) => void
}

export const useTrustStore = create<TrustState>()(
  persist(
    (set) => ({
      trustScore: {
        overall: 82,
        punctuality: 85,
        regularity: 78,
        seniority: 90,
        referral: 70,
        badges: ['Toujours à l\'heure', 'Membre fidèle', 'Parrain actif'],
      },
      penalties: [
        {
          id: 'pen-1',
          tontineId: 'tontine-1',
          tontineName: 'Tontine Famille Cotonou',
          amount: 2500,
          daysLate: 3,
          originalAmount: 50000,
          status: 'active',
        },
      ],

      updateScore: (score) =>
        set((state) => ({
          trustScore: { ...state.trustScore, ...score },
        })),

      addPenalty: (penalty) =>
        set((state) => ({
          penalties: [...state.penalties, penalty],
        })),

      payPenalty: (id) =>
        set((state) => ({
          penalties: state.penalties.map((p) =>
            p.id === id ? { ...p, status: 'paid' as const } : p
          ),
        })),
    }),
    {
      name: 'trust-storage',
    }
  )
)
