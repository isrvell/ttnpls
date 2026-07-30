import { create } from 'zustand'
import { generateId } from '@/lib/utils'
import { useAuthStore } from './authStore'

export type TontineStatus = 'active' | 'completed' | 'draft' | 'paused'
export type TontineFrequency = 'weekly' | 'biweekly' | 'monthly'
export type OrderType = 'random' | 'designated' | 'bidding'

export interface TontineMember {
  id: string
  userId: string
  name: string
  phone: string
  avatar?: string
  position: number
  hasReceived: boolean
  contributionStatus: 'paid' | 'pending' | 'late'
}

export interface TontineContribution {
  id: string
  memberId: string
  memberName: string
  amount: number
  cycleId: string
  status: 'paid' | 'pending' | 'late'
  paidAt?: string
  paymentMethod?: string
}

export interface TontineCycle {
  id: string
  cycleNumber: number
  beneficiaryId: string
  beneficiaryName: string
  scheduledDate: string
  disbursedAt?: string
  totalAmount: number
  contributionsCount: number
  status: 'upcoming' | 'active' | 'completed'
}

export interface Tontine {
  id: string
  name: string
  description?: string
  adminId: string
  amount: number // FCFA par cycle
  frequency: TontineFrequency
  maxMembers: number
  currentMembers: number
  orderType: OrderType
  status: TontineStatus
  startDate: string
  endDate?: string
  currentCycle: number
  totalCycles: number
  members: TontineMember[]
  cycles: TontineCycle[]
  createdAt: string
  // Stats calculées
  totalCollected: number
  nextDisbursement?: string
  nextBeneficiary?: string
  progressPercent: number
}

interface TontineState {
  tontines: Tontine[]
  activeTontine: Tontine | null
  isLoading: boolean
  setTontines: (tontines: Tontine[]) => void
  setActiveTontine: (tontine: Tontine | null) => void
  addTontine: (tontine: Tontine) => void
  updateTontine: (id: string, data: Partial<Tontine>) => void
  setLoading: (loading: boolean) => void
  shuffleMembers: (tontineId: string) => void
  setMemberPosition: (tontineId: string, memberId: string, position: number) => void
  advanceCycle: (tontineId: string) => void
}

export const useTontineStore = create<TontineState>((set) => ({
  tontines: [],
  activeTontine: null,
  isLoading: false,

  setTontines: (tontines) => set({ tontines }),
  setActiveTontine: (tontine) => set({ activeTontine: tontine }),
  addTontine: (tontine) =>
    set((state) => ({ tontines: [tontine, ...state.tontines] })),
  updateTontine: (id, data) =>
    set((state) => ({
      tontines: state.tontines.map((t) =>
        t.id === id ? { ...t, ...data } : t
      ),
      activeTontine: state.activeTontine?.id === id ? { ...state.activeTontine, ...data } : state.activeTontine,
    })),
  setLoading: (isLoading) => set({ isLoading }),

  shuffleMembers: (tontineId) =>
    set((state) => {
      const tontine = state.tontines.find((t) => t.id === tontineId)
      if (!tontine) return {}

      // Shuffle using Fisher-Yates
      const shuffled = [...tontine.members]
      for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
      }

      // Reassign positions
      const updatedMembers = shuffled.map((m, idx) => ({
        ...m,
        position: idx + 1,
      }))

      // Create cycles for each member
      const totalAmount = tontine.amount * tontine.maxMembers
      const newCycles = updatedMembers.map((m, idx) => {
        const scheduledDate = new Date()
        if (tontine.frequency === 'weekly') {
          scheduledDate.setDate(scheduledDate.getDate() + (idx + 1) * 7)
        } else if (tontine.frequency === 'biweekly') {
          scheduledDate.setDate(scheduledDate.getDate() + (idx + 1) * 14)
        } else {
          scheduledDate.setMonth(scheduledDate.getMonth() + (idx + 1))
        }

        return {
          id: `cycle-${generateId()}`,
          cycleNumber: idx + 1,
          beneficiaryId: m.userId,
          beneficiaryName: m.name,
          scheduledDate: scheduledDate.toISOString().split('T')[0],
          totalAmount,
          contributionsCount: 0,
          status: (idx === 0 ? 'active' : 'upcoming') as 'active' | 'upcoming' | 'completed',
        }
      })

      const updatedTontine = {
        ...tontine,
        status: 'active' as const,
        currentCycle: 1,
        members: updatedMembers,
        cycles: newCycles,
        nextDisbursement: newCycles[0]?.scheduledDate,
        nextBeneficiary: newCycles[0]?.beneficiaryName,
        progressPercent: 0,
      }

      return {
        tontines: state.tontines.map((t) => (t.id === tontineId ? updatedTontine : t)),
        activeTontine: state.activeTontine?.id === tontineId ? updatedTontine : state.activeTontine,
      }
    }),

  setMemberPosition: (tontineId, memberId, position) =>
    set((state) => {
      const tontine = state.tontines.find((t) => t.id === tontineId)
      if (!tontine) return {}

      // Swap positions
      const oldPos = tontine.members.find(m => m.id === memberId)?.position
      if (!oldPos) return {}

      const updatedMembers = tontine.members.map((m) => {
        if (m.id === memberId) {
          return { ...m, position }
        } else if (m.position === position) {
          return { ...m, position: oldPos }
        }
        return m
      }).sort((a, b) => a.position - b.position)

      // Re-create/update cycle beneficiary ordering
      const updatedCycles = tontine.cycles.map((c) => {
        const m = updatedMembers.find((member) => member.position === c.cycleNumber)
        if (m) {
          return {
            ...c,
            beneficiaryId: m.userId,
            beneficiaryName: m.name,
          }
        }
        return c
      })

      const activeCycle = updatedCycles.find(c => c.cycleNumber === tontine.currentCycle)

      const updatedTontine = {
        ...tontine,
        members: updatedMembers,
        cycles: updatedCycles,
        nextBeneficiary: activeCycle?.beneficiaryName,
      }

      return {
        tontines: state.tontines.map((t) => (t.id === tontineId ? updatedTontine : t)),
        activeTontine: state.activeTontine?.id === tontineId ? updatedTontine : state.activeTontine,
      }
    }),

  advanceCycle: (tontineId) =>
    set((state) => {
      const tontine = state.tontines.find((t) => t.id === tontineId)
      if (!tontine) return {}

      const currentCycleNum = tontine.currentCycle
      const totalCycles = tontine.totalCycles

      // Mark current cycle as completed
      const updatedCycles = tontine.cycles.map((c) => {
        if (c.cycleNumber === currentCycleNum) {
          return {
            ...c,
            status: 'completed' as const,
            disbursedAt: new Date().toISOString().split('T')[0],
          }
        } else if (c.cycleNumber === currentCycleNum + 1) {
          return {
            ...c,
            status: 'active' as const,
          }
        }
        return c
      })

      // Payout logic: Find the beneficiary of the current cycle
      const beneficiary = tontine.cycles.find((c) => c.cycleNumber === currentCycleNum)
      if (beneficiary) {
        const payoutAmount = tontine.amount * tontine.members.length
        // If it is the current logged-in user, credit their wallet in authStore!
        const authState = useAuthStore.getState()
        if (authState.user && authState.user.id === beneficiary.beneficiaryId) {
          authState.updateWallet(payoutAmount)
        }
      }

      const nextCycleNum = currentCycleNum + 1
      const isCompleted = nextCycleNum > totalCycles
      const nextCycle = updatedCycles.find((c) => c.cycleNumber === nextCycleNum)

      // Reset all members to pending for the next cycle
      const resetMembers = tontine.members.map((m) => ({
        ...m,
        contributionStatus: 'pending' as const,
      }))

      const updatedTontine = {
        ...tontine,
        currentCycle: isCompleted ? currentCycleNum : nextCycleNum,
        status: (isCompleted ? 'completed' : tontine.status) as any,
        cycles: updatedCycles,
        members: resetMembers,
        nextDisbursement: nextCycle?.scheduledDate || '',
        nextBeneficiary: nextCycle?.beneficiaryName || '',
        progressPercent: isCompleted ? 100 : Math.round((nextCycleNum / totalCycles) * 100),
      }

      return {
        tontines: state.tontines.map((t) => (t.id === tontineId ? updatedTontine : t)),
        activeTontine: state.activeTontine?.id === tontineId ? updatedTontine : state.activeTontine,
      }
    }),
}))
