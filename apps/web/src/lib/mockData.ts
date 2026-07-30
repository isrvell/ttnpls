import { Tontine, TontineMember, TontineCycle } from '@/stores/tontineStore'
import { User } from '@/stores/authStore'
import { generateId } from '@/lib/utils'

// ---- Mock Users ----
export const MOCK_USER: User = {
  id: 'user-001',
  name: 'Kanda Mensah',
  phone: '+229 97 12 34 56',
  kycStatus: 'verified',
  wallet: 45000,
  createdAt: '2026-01-15T00:00:00Z',
}

const members: TontineMember[] = [
  { id: 'm1', userId: 'user-001', name: 'Kanda Mensah',      phone: '+229 97 12 34 56', position: 1, hasReceived: true,  contributionStatus: 'paid' },
  { id: 'm2', userId: 'user-002', name: 'Aïssatou Diallo',  phone: '+229 97 23 45 67', position: 2, hasReceived: false, contributionStatus: 'paid' },
  { id: 'm3', userId: 'user-003', name: 'Prosper Gnimavo',  phone: '+229 97 34 56 78', position: 3, hasReceived: false, contributionStatus: 'late' },
  { id: 'm4', userId: 'user-004', name: 'Fatou Traoré',     phone: '+229 97 45 67 89', position: 4, hasReceived: false, contributionStatus: 'pending' },
  { id: 'm5', userId: 'user-005', name: 'Rodrigue Hounsa',  phone: '+229 97 56 78 90', position: 5, hasReceived: false, contributionStatus: 'paid' },
  { id: 'm6', userId: 'user-006', name: 'Clarisse Ahounou', phone: '+229 97 67 89 01', position: 6, hasReceived: false, contributionStatus: 'pending' },
]

const cycles: TontineCycle[] = [
  { id: 'c1', cycleNumber: 1, beneficiaryId: 'user-001', beneficiaryName: 'Kanda Mensah',      scheduledDate: '2026-02-01', disbursedAt: '2026-02-01', totalAmount: 80000, contributionsCount: 8, status: 'completed' },
  { id: 'c2', cycleNumber: 2, beneficiaryId: 'user-002', beneficiaryName: 'Aïssatou Diallo',  scheduledDate: '2026-03-01', disbursedAt: '2026-03-01', totalAmount: 80000, contributionsCount: 8, status: 'completed' },
  { id: 'c3', cycleNumber: 3, beneficiaryId: 'user-003', beneficiaryName: 'Prosper Gnimavo',  scheduledDate: '2026-04-01', totalAmount: 80000, contributionsCount: 4,  status: 'active' },
  { id: 'c4', cycleNumber: 4, beneficiaryId: 'user-004', beneficiaryName: 'Fatou Traoré',     scheduledDate: '2026-05-01', totalAmount: 80000, contributionsCount: 0,  status: 'upcoming' },
]

export const MOCK_TONTINES: Tontine[] = [
  {
    id: 'tont-001',
    name: 'Family Savings Co',
    description: 'Notre tontine mensuelle entre membres de la famille.',
    adminId: 'user-001',
    amount: 5000,
    frequency: 'monthly',
    maxMembers: 8,
    currentMembers: 8,
    orderType: 'designated',
    status: 'active',
    startDate: '2026-01-01',
    endDate: '2026-12-01',
    currentCycle: 4,
    totalCycles: 12,
    members: members.map(m=>({...m, contributionStatus: m.id==='m1'?'pending':'paid'})),
    cycles,
    createdAt: '2025-12-20T00:00:00Z',
    totalCollected: 80000,
    nextDisbursement: '2026-05-01',
    nextBeneficiary: 'Kanda Mensah', // My turn is next in the logic
    progressPercent: 62,
  },
  {
    id: 'tont-002',
    name: 'Tech Hub Fund',
    description: 'Bi-weekly savings for the tech community.',
    adminId: 'user-007',
    amount: 10000,
    frequency: 'biweekly',
    maxMembers: 20,
    currentMembers: 20,
    orderType: 'random',
    status: 'active', // Should show STARTING SOON tag or similar
    startDate: '2026-05-01',
    currentCycle: 1,
    totalCycles: 20,
    members: [],
    cycles: [],
    createdAt: '2026-03-15T00:00:00Z',
    totalCollected: 200000,
    nextDisbursement: '2026-05-15',
    progressPercent: 28,
  },
  {
    id: 'tont-003',
    name: 'Market Traders Cotonou',
    description: 'Tontine hebdomadaire pour les commerçants.',
    adminId: 'user-008',
    amount: 25000,
    frequency: 'weekly',
    maxMembers: 12,
    currentMembers: 12,
    orderType: 'designated',
    status: 'active',
    startDate: '2026-04-01',
    currentCycle: 3,
    totalCycles: 12,
    members: [],
    cycles: [],
    createdAt: '2026-03-25T00:00:00Z',
    totalCollected: 250000,
    nextDisbursement: '2026-04-28',
    progressPercent: 88,
  },
]

export const MOCK_TRANSACTIONS = [
  { id: generateId(), type: 'contribution', tontineName: 'Family Savings Co',   amount: 25000, fee: 625,  date: '2026-04-24', status: 'completed', operator: 'MTN Mobile Money', label: 'Monthly Contribution', time: '14:30', positive: true },
  { id: generateId(), type: 'contribution', tontineName: 'Family Savings Co',   amount: 5000,  fee: 125,  date: '2026-04-24', status: 'completed', operator: 'Celtiis Cash',             label: 'Late Fee Payment',     time: '09:15', positive: true },
  { id: generateId(), type: 'disbursement', tontineName: 'Market Traders Cotonou',amount:-250000, fee: 0,   date: '2026-04-15', status: 'completed', operator: 'Moov Africa',      label: 'Cycle Payout',         time: '11:00', positive: false },
  { id: generateId(), type: 'contribution', tontineName: 'Family Savings Co',   amount: 10000, fee: 250,  date: '2026-04-15', status: 'pending',   operator: 'MTN Mobile Money', label: 'Extra Contribution',   time: '16:45', positive: true },
]
