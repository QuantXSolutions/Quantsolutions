import Sidebar from '../components/dashboard/Sidebar';
import BottomNav from '../components/dashboard/BottomNav';
import ProfileCard from '../components/dashboard/ProfileCard';
import SummaryLine from '../components/dashboard/SummaryLine';
import PerformanceChart from '../components/dashboard/PerformanceChart';
import RecentActivity from '../components/dashboard/RecentActivity';
import AIBriefing from '../components/dashboard/AIBriefing';
import ActivePlans from '../components/dashboard/ActivePlans';
import AssetAllocation from '../components/dashboard/AssetAllocation';
import useDashboardData from './useDashboardData';

export default function DashboardPage() {
  const { data, loading, error } = useDashboardData();

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center text-gray-500 text-sm">Loading…</div>;
  }

  if (error || !data) {
    return (
      <div className="min-h-screen flex items-center justify-center text-brand-negative text-sm">
        Couldn't load your dashboard. Please try again.
      </div>
    );
  }

  const { summary, activity, activityTotalCount, profile } = data;

  return (
    <div className="min-h-screen flex bg-bg-base">
      <Sidebar />

      <div className="flex-1 flex flex-col md:flex-row">
        {/* Mobile top bar */}
        <div className="flex md:hidden items-center justify-between bg-brand-black px-4 py-3.5">
          <div className="font-display font-semibold text-sm text-brand-offwhite">
            Quant<span className="text-brand-yellow">Solutions</span>
          </div>
          <div className="w-8 h-8 rounded-full bg-brand-charcoal flex items-center justify-center font-display font-medium text-xs text-brand-yellow">
            {profile.name
              .split(' ')
              .map((p) => p[0])
              .join('')
              .slice(0, 2)
              .toUpperCase()}
          </div>
        </div>

        {/* Main content */}
        <main className="flex-1 px-5 md:px-7 py-6 pb-24 md:pb-6">
          <SummaryLine value={summary.currentValue} percentChange={summary.percentChange} />
          <PerformanceChart weeklyValues={summary.weeklyValues} />

          {/* Mobile-only order: activity, briefing, plans, allocation */}
          <div className="md:hidden">
            <RecentActivity items={activity} totalCount={activityTotalCount} />
            <AIBriefing message={summary.aiBriefing} />
            <ActivePlans plans={summary.plans} />
            <AssetAllocation allocation={summary.allocation} />
          </div>

          {/* Desktop: only activity lives in main column */}
          <div className="hidden md:block">
            <RecentActivity items={activity} totalCount={activityTotalCount} />
          </div>
        </main>

        {/* Desktop right rail */}
        <aside className="hidden md:flex md:w-64 md:shrink-0 flex-col gap-5 px-5 py-6 border-l border-gray-300/60">
          <ProfileCard name={profile.name} tier={profile.tier} />
          <AIBriefing message={summary.aiBriefing} />
          <ActivePlans plans={summary.plans} />
          <AssetAllocation allocation={summary.allocation} />
        </aside>
      </div>

      <BottomNav />
    </div>
  );
}
