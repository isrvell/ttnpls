import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { generateId } from '@/lib/utils'

export type LoanStatus = 'pending' | 'approved' | 'active' | 'repaid' | 'overdue'

export interface Loan {
  id: string
  borrowerId: string
  borrowerName: string
  tontineId: string
  tontineName: string
  amount: number
  interest: number
  totalDue: number
  amountPaid: number
  weeklyPayment: number
  status: LoanStatus
  requestDate: string
  approvedDate?: string
  dueDate: string
  reason: string
}

interface LoanState {
  loans: Loan[]
  requestLoan: (data: {
    borrowerId: string
    borrowerName: string
    tontineId: string
    tontineName: string
    amount: number
    durationWeeks: number
    reason: string
  }) => void
  approveLoan: (loanId: string) => void
  makePayment: (loanId: string, amount: number) => void
  getActiveLoans: (borrowerId: string) => Loan[]
}

export const useLoanStore = create<LoanState>()(
  persist(
    (set, get) => ({
      loans: [
        {
          id: 'loan-001',
          borrowerId: 'user-1',
          borrowerName: 'Kofi Mensah',
          tontineId: 'tontine-1',
          tontineName: 'Épargne Cotonou',
          amount: 50000,
          interest: 2500,
          totalDue: 52500,
          amountPaid: 30000,
          weeklyPayment: 6563,
          status: 'active',
          requestDate: '2026-05-10',
          approvedDate: '2026-05-12',
          dueDate: '2026-07-12',
          reason: 'Achat de matériel scolaire',
        },
        {
          id: 'loan-002',
          borrowerId: 'user-1',
          borrowerName: 'Kofi Mensah',
          tontineId: 'tontine-1',
          tontineName: 'Épargne Cotonou',
          amount: 25000,
          interest: 1250,
          totalDue: 26250,
          amountPaid: 26250,
          weeklyPayment: 4375,
          status: 'repaid',
          requestDate: '2026-03-01',
          approvedDate: '2026-03-03',
          dueDate: '2026-04-14',
          reason: 'Frais médicaux urgents',
        },
      ],

      requestLoan: (data) =>
        set((state) => {
          const interest = Math.round(data.amount * 0.05)
          const totalDue = data.amount + interest
          const weeklyPayment = Math.ceil(totalDue / data.durationWeeks)
          const dueDate = new Date()
          dueDate.setDate(dueDate.getDate() + data.durationWeeks * 7)

          const newLoan: Loan = {
            id: `loan-${generateId()}`,
            borrowerId: data.borrowerId,
            borrowerName: data.borrowerName,
            tontineId: data.tontineId,
            tontineName: data.tontineName,
            amount: data.amount,
            interest,
            totalDue,
            amountPaid: 0,
            weeklyPayment,
            status: 'pending',
            requestDate: new Date().toISOString().split('T')[0],
            dueDate: dueDate.toISOString().split('T')[0],
            reason: data.reason,
          }

          return { loans: [newLoan, ...state.loans] }
        }),

      approveLoan: (loanId) =>
        set((state) => ({
          loans: state.loans.map((loan) =>
            loan.id === loanId
              ? {
                  ...loan,
                  status: 'active' as const,
                  approvedDate: new Date().toISOString().split('T')[0],
                }
              : loan
          ),
        })),

      makePayment: (loanId, amount) =>
        set((state) => ({
          loans: state.loans.map((loan) => {
            if (loan.id !== loanId) return loan
            const newAmountPaid = loan.amountPaid + amount
            const isRepaid = newAmountPaid >= loan.totalDue
            return {
              ...loan,
              amountPaid: newAmountPaid,
              status: isRepaid ? ('repaid' as const) : loan.status,
            }
          }),
        })),

      getActiveLoans: (borrowerId) => {
        return get().loans.filter(
          (loan) => loan.borrowerId === borrowerId && loan.status === 'active'
        )
      },
    }),
    {
      name: 'ttnpls-loans',
    }
  )
)
