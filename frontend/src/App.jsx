import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'react-hot-toast';
import { useEffect } from 'react';
import useAuthStore from './store/authStore';

// Public pages
import LandingPage       from './pages/LandingPage';
import StatusPage from './pages/StatusPage';
import CommunityPage from './pages/CommunityPage';
import AuthPage          from './pages/AuthPage';
import AuthCallbackPage  from './pages/AuthCallbackPage';
import VerifyEmailPage   from './pages/VerifyEmailPage';
import ResetPasswordPage from './pages/ResetPasswordPage';
import AboutPage         from './pages/AboutPage';
import ContactPage       from './pages/ContactPage';
import FeaturesPage from './pages/FeaturesPage';
import PricingPage from './pages/PricingPage';
import PrivacyPage       from './pages/PrivacyPage';
import TermsPage         from './pages/TermsPage';
import CookiesPage       from './pages/CookiesPage';
import DisclaimerPage    from './pages/DisclaimerPage';
import NotFoundPage      from './pages/NotFoundPage';

// Protected pages
import DashboardPage     from './pages/DashboardPage';
import CryptoPage        from './pages/CryptoPage';
import CryptoDetailPage  from './pages/CryptoDetailPage';
import StocksPage        from './pages/StocksPage';
import PortfolioPage     from './pages/PortfolioPage';
import WatchlistPage     from './pages/WatchlistPage';
import AlertsPage        from './pages/AlertsPage';
import NewsPage          from './pages/NewsPage';
import SettingsPage      from './pages/SettingsPage';
import AdminPage         from './pages/AdminPage';

const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 30000, retry: 1, refetchOnWindowFocus: false } },
});

function ProtectedRoute({ children, adminOnly = false }) {
  const { isAuthenticated, user } = useAuthStore();
  if (!isAuthenticated) return <Navigate to="/auth" replace />;
  if (adminOnly && user?.role !== 'admin') return <Navigate to="/dashboard" replace />;
  return children;
}

function PublicRoute({ children }) {
  const { isAuthenticated } = useAuthStore();
  return isAuthenticated ? <Navigate to="/dashboard" replace /> : children;
}

function App() {
  const { fetchUser, isAuthenticated } = useAuthStore();
  useEffect(() => {
    if (localStorage.getItem('accessToken') && isAuthenticated) fetchUser();
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          {/* ── Public ── */}
          <Route path="/"                   element={<LandingPage />} />
          <Route path="/auth"               element={<PublicRoute><AuthPage /></PublicRoute>} />
          <Route path="/auth/callback"      element={<AuthCallbackPage />} />
          <Route path="/verify-email/:token" element={<VerifyEmailPage />} />
          <Route path="/reset-password/:token" element={<ResetPasswordPage />} />
          <Route path="/about"              element={<AboutPage />} />
          <Route path="/contact"            element={<ContactPage />} />
          <Route path="/features" element={<FeaturesPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/privacy"            element={<PrivacyPage />} />
          <Route path="/terms"              element={<TermsPage />} />
          <Route path="/cookies"            element={<CookiesPage />} />
          <Route path="/disclaimer"         element={<DisclaimerPage />} />
          <Route path="/status" element={<StatusPage />} />
        <Route path="/community" element={<CommunityPage />} />
        <Route path="/community/:tab" element={<CommunityPage />} />

          {/* ── Protected ── */}
          <Route path="/dashboard"  element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
          <Route path="/crypto"     element={<ProtectedRoute><CryptoPage /></ProtectedRoute>} />
          <Route path="/crypto/:id" element={<ProtectedRoute><CryptoDetailPage /></ProtectedRoute>} />
          <Route path="/stocks"     element={<ProtectedRoute><StocksPage /></ProtectedRoute>} />
          <Route path="/portfolio"  element={<ProtectedRoute><PortfolioPage /></ProtectedRoute>} />
          <Route path="/watchlist"  element={<ProtectedRoute><WatchlistPage /></ProtectedRoute>} />
          <Route path="/alerts"     element={<ProtectedRoute><AlertsPage /></ProtectedRoute>} />
          <Route path="/news"       element={<ProtectedRoute><NewsPage /></ProtectedRoute>} />
          <Route path="/settings"   element={<ProtectedRoute><SettingsPage /></ProtectedRoute>} />

          {/* ── Admin ── */}
          <Route path="/admin/*"    element={<ProtectedRoute adminOnly><AdminPage /></ProtectedRoute>} />

          {/* ── 404 ── */}
          <Route path="*"           element={<NotFoundPage />} />
        </Routes>
      </BrowserRouter>

      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#0f1520',
            color: '#e2e8f0',
            border: '1px solid rgba(0,212,255,0.18)',
            borderRadius: '12px',
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: '14px',
            boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
          },
          success: { iconTheme: { primary: '#00ff88', secondary: '#0f1520' } },
          error:   { iconTheme: { primary: '#ff4757', secondary: '#0f1520' } },
          duration: 4000,
        }}
      />
    </QueryClientProvider>
  );
}

export default App;
