import { NavLink } from 'react-router-dom';
import {
  LayoutDashboardIcon,
  ChartLineIcon,
  ArrowDownCircleIcon,
  ArrowUpCircleIcon,
  SettingsIcon
} from './icons';

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Home', icon: LayoutDashboardIcon },
  { to: '/investments', label: 'Invest', icon: ChartLineIcon },
  { to: '/deposits', label: 'Deposit', icon: ArrowDownCircleIcon },
  { to: '/withdrawals', label: 'Withdraw', icon: ArrowUpCircleIcon },
  { to: '/settings', label: 'Settings', icon: SettingsIcon }
];

export default function BottomNav() {
  return (
    <nav className="flex md:hidden fixed bottom-0 left-0 right-0 bg-brand-black py-2 justify-around z-40">
      {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          className={({ isActive }) =>
            `flex flex-col items-center gap-0.5 text-[10px] ${
              isActive ? 'text-brand-yellow' : 'text-gray-400'
            }`
          }
        >
          <Icon className="w-[19px] h-[19px]" />
          {label}
        </NavLink>
      ))}
    </nav>
  );
}
