import { useLocation } from 'react-router-dom';
import Navbar from './components/layout/Navbar.jsx';
import AmbientBackground from './components/common/AmbientBackground.jsx';
import Footer from './components/layout/Footer.jsx';
import AppRoutes from './routes/AppRoutes.jsx';

function App() {
  const { pathname } = useLocation();
  // DashboardShell (used by /dashboard/*) renders its own fixed sidebar,
  // top bar, and bottom nav, and owns the full viewport — it must not be
  // wrapped in the marketing site's Navbar/Footer, or both fixed headers
  // stack on top of each other.
  const isAppShellRoute = pathname.startsWith('/dashboard');

  if (isAppShellRoute) {
    return <AppRoutes />;
  }

  return (
    <div className="relative flex min-h-screen flex-col bg-brand-offwhite">
      <AmbientBackground />
      <Navbar />
      <main className="flex-1 pt-[73px]">
        <AppRoutes />
      </main>
      <Footer />
    </div>
  );
}

export default App;
