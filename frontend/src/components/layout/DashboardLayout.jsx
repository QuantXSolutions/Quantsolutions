import { NavLink } from 'react-router-dom';

const links = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/dashboard/investments', label: 'Investments' },
  { to: '/dashboard/deposit', label: 'Deposits' },
  { to: '/dashboard/withdrawal', label: 'Withdrawals' },
  { to: '/dashboard/profile', label: 'Settings' }
];

function DashboardLayout({ children }) {
  return (
    <div className="container-page section">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[240px_1fr]">
        <aside className="rounded-2xl border border-white/10 bg-app-surface p-4 lg:h-fit">
          <nav className="flex flex-row gap-2 overflow-x-auto lg:flex-col lg:overflow-visible">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/dashboard'}
                className={({ isActive }) =>
                  `whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-black text-white'
                      : 'text-white hover:bg-white/5'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        </aside>
        <div>{children}</div>
      </div>
    </div>
  );
}

export default DashboardLayout;
