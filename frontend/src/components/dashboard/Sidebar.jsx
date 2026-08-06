import { NavLink } from 'react-router-dom';
import {
  LayoutDashboardIcon,
  ChartLineIcon,
  ArrowDownCircleIcon,
  ArrowUpCircleIcon,
  SettingsIcon
} from './icons';

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboardIcon },
  { to: '/investments', label: 'Investments', icon: ChartLineIcon },
  { to: '/deposits', label: 'Deposits', icon: ArrowDownCircleIcon },
  { to: '/withdrawals', label: 'Withdrawals', icon: ArrowUpCircleIcon },
  { to: '/settings', label: 'Settings', icon: SettingsIcon }
];

export default function Sidebar() {
  return (
    <aside className="hidden md:flex md:w-56 md:flex-col md:shrink-0 bg-brand-black px-4 py-6">
      <div className="font-display font-semibold text-base text-brand-offwhite px-2 mb-8">
        Quant<span className="text-brand-yellow">Solutions</span>
      </div>
      <nav className="flex flex-col gap-1">
        {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-colors ${
                isActive
                  ? 'bg-brand-charcoal text-brand-yellow font-medium'
                  : 'text-gray-400 hover:text-brand-offwhite'
              }`
            }
          >
            <Icon className="w-4 h-4 shrink-0" />
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
