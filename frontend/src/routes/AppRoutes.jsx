import { Routes, Route } from 'react-router-dom';
import HomePage from '../pages/HomePage.jsx';
import AboutPage from '../pages/AboutPage.jsx';
import InvestmentSolutionsPage from '../pages/InvestmentSolutionsPage.jsx';
import OurApproachPage from '../pages/OurApproachPage.jsx';
import FAQPage from '../pages/FAQPage.jsx';
import LegalPage from '../pages/LegalPage.jsx';
import InvestorRelationsPage from '../pages/InvestorRelationsPage.jsx';
import TechnologyPage from '../pages/TechnologyPage.jsx';
import ContactPage from '../pages/ContactPage.jsx';
import LoginPage from '../pages/LoginPage.jsx';
import VerifyEmailPage from '../pages/VerifyEmailPage.jsx';
import RegisterPage from '../pages/RegisterPage.jsx';
import DashboardPage from '../pages/DashboardPage.jsx';
import ActivityPage from '../pages/ActivityPage.jsx';
import InvestmentPlansPage from '../pages/InvestmentPlansPage.jsx';
import TokenizedAssetsPage from '../pages/TokenizedAssetsPage.jsx';
import TokenizedAssetsGridPage from '../pages/TokenizedAssetsGridPage.jsx';
import TokenizedAssetDetailPage from '../pages/TokenizedAssetDetailPage.jsx';
import KycPage from '../pages/KycPage.jsx';
import DepositRequestPage from '../pages/DepositRequestPage.jsx';
import WithdrawalRequestPage from '../pages/WithdrawalRequestPage.jsx';
import ProfilePage from '../pages/ProfilePage.jsx';
import AdminDashboardPage from '../pages/AdminDashboardPage.jsx';
import NotFoundPage from '../pages/NotFoundPage.jsx';
import ProtectedRoute from '../components/common/ProtectedRoute.jsx';
import AdminRoute from '../components/common/AdminRoute.jsx';

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/investment-solutions" element={<InvestmentSolutionsPage />} />
      <Route path="/our-approach" element={<OurApproachPage />} />
      <Route path="/faq" element={<FAQPage />} />
      <Route path="/legal" element={<LegalPage />} />
      <Route path="/about/investor-relations" element={<InvestorRelationsPage />} />
      <Route path="/about/technology" element={<TechnologyPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/verify-email" element={<VerifyEmailPage />} />
      <Route path="/register" element={<RegisterPage />} />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DashboardPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/activity"
        element={
          <ProtectedRoute>
            <ActivityPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/investments"
        element={
          <ProtectedRoute>
            <InvestmentPlansPage />
          </ProtectedRoute>
        }
      />
      <Route path="/tokenized-assets" element={<TokenizedAssetsPage />} />
      <Route
        path="/dashboard/tokenized-assets"
        element={
          <ProtectedRoute>
            <TokenizedAssetsGridPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/tokenized-assets/:slug"
        element={
          <ProtectedRoute>
            <TokenizedAssetDetailPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/deposit"
        element={
          <ProtectedRoute>
            <DepositRequestPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/withdrawal"
        element={
          <ProtectedRoute>
            <WithdrawalRequestPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/profile"
        element={
          <ProtectedRoute>
            <ProfilePage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/kyc"
        element={
          <ProtectedRoute>
            <KycPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin"
        element={
          <AdminRoute>
            <AdminDashboardPage />
          </AdminRoute>
        }
      />

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default AppRoutes;
