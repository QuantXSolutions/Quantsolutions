import { Link, NavLink } from 'react-router-dom';
import { LayoutDashboard, TrendingUp, ArrowDownToLine, ArrowUpFromLine, Settings, ShieldCheck } from 'lucide-react';

// Exactly these 5 items, in this order. Deposits and Withdrawals are
// independent — Withdrawals is never nested under Deposits. Desktop uses
// the full label; mobile bottom nav uses the shorter form, per the mockup.
const navItems = [
  { to: '/dashboard', label: 'Dashboard', mobileLabel: 'Home', icon: LayoutDashboard, end: true },
  { to: '/dashboard/investments', label: 'Investments', mobileLabel: 'Invest', icon: TrendingUp },
  { to: '/dashboard/deposit', label: 'Deposits', mobileLabel: 'Deposit', icon: ArrowDownToLine },
  { to: '/dashboard/withdrawal', label: 'Withdrawals', mobileLabel: 'Withdraw', icon: ArrowUpFromLine },
  { to: '/dashboard/profile', label: 'Settings', mobileLabel: 'Settings', icon: Settings }
];

function initialsFor(user) {
  const first = user?.firstName?.[0] || '';
  const last = user?.lastName?.[0] || '';
  return (first + last).toUpperCase() || 'Q';
}

function DesktopSidebar({ user }) {
  return (
    <aside className="fixed left-0 top-0 hidden h-screen w-60 flex-col bg-brand-black md:flex">
      <div className="px-6 py-6">
        <Link to="/" className="font-display text-lg font-medium text-white">
          Quant<span className="text-brand-yellow">X</span>
        </Link>
      </div>
      <nav className="flex flex-1 flex-col gap-1 px-3">
        {navItems.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                isActive ? 'bg-white/10 text-brand-yellow' : 'text-white/55 hover:bg-white/5 hover:text-white'
              }`
            }
          >
            <Icon className="h-[18px] w-[18px]" />
            {label}
          </NavLink>
        ))}
      </nav>
      {user?.role === 'admin' && (
        <div className="border-t border-white/10 px-3 py-4">
          <NavLink
            to="/admin"
            className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-white/55 transition-colors hover:bg-white/5 hover:text-white"
          >
            <ShieldCheck className="h-[18px] w-[18px]" />
            Admin
          </NavLink>
        </div>
      )}
    </aside>
  );
}

function MobileTopBar({ user }) {
  return (
    <div className="flex items-center justify-between bg-brand-black px-5 py-4 md:hidden">
      <Link to="/" className="font-display text-base font-medium text-white">
        Quant<span className="text-brand-yellow">X</span>
      </Link>
      {user?.role === 'admin' ? (
        <NavLink
          to="/admin"
          className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-charcoal text-brand-yellow"
          aria-label="Admin"
        >
          <ShieldCheck className="h-4 w-4" />
        </NavLink>
      ) : (
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-charcoal text-xs font-semibold text-brand-yellow">
          {initialsFor(user)}
        </div>
      )}
    </div>
  );
}

function MobileBottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 flex items-stretch justify-around bg-brand-black md:hidden">
      {navItems.map(({ to, mobileLabel, icon: Icon, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          className={({ isActive }) =>
            `flex flex-1 flex-col items-center gap-1 py-2.5 text-[11px] font-medium ${
              isActive ? 'text-brand-yellow' : 'text-white/50'
            }`
          }
        >
          <Icon className="h-5 w-5" />
          {mobileLabel}
        </NavLink>
      ))}
    </nav>
  );
}

/**
 * DashboardShell — dark sidebar/top bar/bottom nav (bg-brand-black), light
 * main content area (bg-bg-base), per the approved reference mockup.
 * Desktop: fixed sidebar + content offset by its width.
 * Mobile: top bar + fixed bottom nav, content stacks single-column.
 */
function DashboardShell({ user, children }) {
  return (
    <div className="min-h-screen bg-bg-base">
      <DesktopSidebar user={user} />
      <MobileTopBar user={user} />
      <div className="md:ml-60">
        <div className="pb-20 md:pb-0">{children}</div>
      </div>
      <MobileBottomNav />
    </div>
  );
}

export default DashboardShell;
export { initialsFor };
