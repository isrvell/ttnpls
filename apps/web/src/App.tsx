import { useEffect } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuthStore } from '@/stores/authStore'
import { useTontineStore } from '@/stores/tontineStore'
import { MOCK_USER, MOCK_TONTINES } from '@/lib/mockData'

// Pages
import LandingPage from '@/pages/LandingPage'
import LoginPage from '@/pages/LoginPage'
import RegisterPage from '@/pages/RegisterPage'
import OnboardingPage from '@/pages/OnboardingPage'
import DashboardPage from '@/pages/DashboardPage'
import GroupesPage from '@/pages/GroupesPage'
import ContribuerPage from '@/pages/ContribuerPage'
import TontinePage from '@/pages/TontinePage'
import CreateTontinePage from '@/pages/CreateTontinePage'
import PaymentPage from '@/pages/PaymentPage'
import ProfilePage from '@/pages/ProfilePage'
import HistoriquePage from '@/pages/HistoriquePage'
import NotificationsPage from '@/pages/NotificationsPage'
import InvitePage from '@/pages/InvitePage'
import ChatPage from '@/pages/ChatPage'
import CommunityPage from '@/pages/CommunityPage'
import RewardsPage from '@/pages/RewardsPage'
import KYCPage from '@/pages/KYCPage'
import SupportPage from '@/pages/SupportPage'
import StatsPage from '@/pages/StatsPage'
import SharePage from '@/pages/SharePage'
import SplashScreen from '@/pages/SplashScreen'
import EditProfilePage from '@/pages/EditProfilePage'
import SecurityPage from '@/pages/SecurityPage'
import ReceiptPage from '@/pages/ReceiptPage'
import WalletPage from '@/pages/WalletPage'
import WithdrawPage from '@/pages/WithdrawPage'
import TransactionsPage from '@/pages/TransactionsPage'
import TrustScorePage from '@/pages/TrustScorePage'
import PenaltiesPage from '@/pages/PenaltiesPage'
import LoansPage from '@/pages/LoansPage'
import DrawPage from '@/pages/DrawPage'
import ReferralPage from '@/pages/ReferralPage'
import RemindersPage from '@/pages/RemindersPage'
import GroupRulesPage from '@/pages/GroupRulesPage'

// Layout
import AppLayout from '@/components/layout/AppLayout'

function PrivateRoute({ children }: { children: React.ReactNode }) {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated)
  return isAuthenticated ? <>{children}</> : <Navigate to="/login" replace />
}

function PublicRoute({ children }: { children: React.ReactNode }) {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated)
  return !isAuthenticated ? <>{children}</> : <Navigate to="/dashboard" replace />
}

export default function App() {
  const { isAuthenticated, login } = useAuthStore()
  const { setTontines, tontines } = useTontineStore()

  useEffect(() => {
    if (!isAuthenticated) {
      login(MOCK_USER, 'mock-token')
    }
    if (tontines.length === 0) {
      setTontines(MOCK_TONTINES)
    }
  }, [])

  return (
    <Routes>
      {/* Public routes */}
      <Route path="/" element={<SplashScreen />} />
      <Route path="/landing" element={<LandingPage />} />
      <Route path="/onboarding" element={<PublicRoute><OnboardingPage /></PublicRoute>} />
      <Route path="/login" element={<PublicRoute><LoginPage /></PublicRoute>} />
      <Route path="/register" element={<PublicRoute><RegisterPage /></PublicRoute>} />

      {/* Protected routes */}
      <Route
        element={
          <PrivateRoute>
            <AppLayout />
          </PrivateRoute>
        }
      >
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/groupes" element={<GroupesPage />} />
        <Route path="/contribuer" element={<ContribuerPage />} />
        <Route path="/tontines/create" element={<CreateTontinePage />} />
        <Route path="/tontines/:id" element={<TontinePage />} />
        <Route path="/tontines/:id/invite" element={<InvitePage />} />
        <Route path="/payment/:tontineId" element={<PaymentPage />} />
        <Route path="/historique" element={<HistoriquePage />} />
        <Route path="/profil" element={<ProfilePage />} />
        <Route path="/notifications" element={<NotificationsPage />} />
        <Route path="/profil/edit" element={<EditProfilePage />} />
        <Route path="/profil/security" element={<SecurityPage />} />
        <Route path="/receipt/:id" element={<ReceiptPage />} />
        <Route path="/chat/:id" element={<ChatPage />} />
        <Route path="/community" element={<CommunityPage />} />
        <Route path="/rewards" element={<RewardsPage />} />
        <Route path="/kyc" element={<KYCPage />} />
        <Route path="/support" element={<SupportPage />} />
        <Route path="/stats" element={<StatsPage />} />
        <Route path="/share" element={<SharePage />} />
        <Route path="/wallet" element={<WalletPage />} />
        <Route path="/wallet/withdraw" element={<WithdrawPage />} />
        <Route path="/transactions" element={<TransactionsPage />} />
        <Route path="/trust-score" element={<TrustScorePage />} />
        <Route path="/penalties" element={<PenaltiesPage />} />
        <Route path="/loans" element={<LoansPage />} />
        <Route path="/tontines/:id/draw" element={<DrawPage />} />
        <Route path="/referral" element={<ReferralPage />} />
        <Route path="/reminders" element={<RemindersPage />} />
        <Route path="/tontines/:id/rules" element={<GroupRulesPage />} />
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
