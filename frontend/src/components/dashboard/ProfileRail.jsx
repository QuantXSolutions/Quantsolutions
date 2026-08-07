import { initialsFor } from './DashboardShell.jsx';

function ProfileRail({ user, planTier }) {
  return (
    <div className="hidden items-center gap-3 md:flex">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-charcoal text-base font-semibold text-brand-yellow">
        {initialsFor(user)}
      </div>
      <div>
        <p className="text-sm font-medium text-brand-black">
          {user?.firstName} {user?.lastName}
        </p>
        <p className="text-xs text-gray-400">{planTier || 'No active plan'}</p>
      </div>
    </div>
  );
}

export default ProfileRail;
