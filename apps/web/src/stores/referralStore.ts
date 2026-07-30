import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface Referral {
  id: string
  name: string
  phone: string
  status: 'registered' | 'active' | 'inactive'
  joinedDate: string
  firstContributionDate?: string
}

interface ReferralState {
  referralCode: string
  referrals: Referral[]
  totalBonus: number
  addReferral: (referral: Referral) => void
  updateReferralStatus: (id: string, status: Referral['status']) => void
}

export const useReferralStore = create<ReferralState>()(
  persist(
    (set) => ({
      referralCode: 'ONEHAND-KDM42',
      referrals: [
        {
          id: 'ref-1',
          name: 'Aminata Diallo',
          phone: '+229 97 12 34 56',
          status: 'active',
          joinedDate: '2025-11-10',
          firstContributionDate: '2025-11-18',
        },
        {
          id: 'ref-2',
          name: 'Koffi Mensah',
          phone: '+229 96 45 67 89',
          status: 'active',
          joinedDate: '2025-12-02',
          firstContributionDate: '2025-12-10',
        },
        {
          id: 'ref-3',
          name: 'Rachida Bello',
          phone: '+229 91 23 45 67',
          status: 'registered',
          joinedDate: '2026-01-15',
        },
      ],
      totalBonus: 1500,

      addReferral: (referral) =>
        set((state) => ({
          referrals: [...state.referrals, referral],
        })),

      updateReferralStatus: (id, status) =>
        set((state) => ({
          referrals: state.referrals.map((r) =>
            r.id === id ? { ...r, status } : r
          ),
        })),
    }),
    {
      name: 'referral-storage',
    }
  )
)
