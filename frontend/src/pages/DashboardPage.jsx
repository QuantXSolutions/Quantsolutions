import { useEffect, useState } from 'react';
import { useAuth } from '../hooks/useAuth.js';
import { getPortfolioSummaryRequest, getPortfolioOverviewRequest } from '../api/portfolioApi.js';
import { getMySelectionsRequest } from '../api/userInvestmentApi.js';
import DashboardShell from '../components/dashboard/DashboardShell.jsx';
import SummaryLine from '../components/dashboard/SummaryLine.jsx';
import PerformanceChart from '../components/dashboard/PerformanceChart.jsx';
import RecentActivity from '../components/dashboard/RecentActivity.jsx';
import TokenizedAssetsPreview from '../components/dashboard/TokenizedAssetsPreview.jsx';
import ActivePlans from '../components/dashboard/ActivePlans.jsx';
import AIBriefing from '../components/dashboard/AIBriefing.jsx';
import AllocationDonut from '../components/dashboard/AllocationDonut.jsx';
import ProfileRail from '../components/dashboard/ProfileRail.jsx';
import Loader from '../components/common/Loader.jsx';

function DashboardPage() {
  const { user } = useAuth();
  const [summary, setSummary] = useState(null);
  const [overview, setOverview] = useState(null);
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    Promise.allSettled([
      getPortfolioSummaryRequest(),
      getPortfolioOverviewRequest(),
      getMySelectionsRequest()
    ]).then(([summaryRes, overviewRes, plansRes]) => {
      if (!isMounted) return;
      if (summaryRes.status === 'fulfilled') setSummary(summaryRes.value.data.summary);
      if (overviewRes.status === 'fulfilled') setOverview(overviewRes.value.data.overview);
      if (plansRes.status === 'fulfilled') {
        const active = (plansRes.value.data.selections || []).filter((p) => p.status === 'active');
        setPlans(active);
      }
      setLoading(false);
    });

    return () => {
      isMounted = false;
    };
  }, []);

  const planTier = plans[0]?.planName || null;

  return (
    <DashboardShell user={user}>
      <div className="px-4 py-4 sm:px-6 md:px-10 md:py-10">
        <h1 className="hidden font-display text-2xl font-medium text-brand-black md:block">
          Welcome{user?.firstName ? `, ${user.firstName}` : ''}
        </h1>

        {loading ? (
          <div className="mt-8">
            <Loader label="Loading your dashboard..." />
          </div>
        ) : (
          <div className="flex flex-col gap-6 md:mt-6 md:flex-row md:items-start md:gap-8">
            {/* Main column */}
            <div className="flex-1 space-y-4 md:space-y-6">
              <SummaryLine
                portfolioValue={summary?.portfolioValue || 0}
                roiPercent={overview?.roiPercent || 0}
              />
              <PerformanceChart growthSeries={overview?.growthSeries} />
              <div className="hidden md:block">
                <RecentActivity />
                <div className="mt-6">
                  <TokenizedAssetsPreview />
                </div>
              </div>
            </div>

            {/* Right rail: profile, briefing, plans, allocation (desktop).
                On mobile this same block re-orders to: recent activity,
                briefing, plans, allocation, per spec. */}
            <div className="space-y-4 md:w-80 md:shrink-0 md:space-y-6">
              <ProfileRail user={user} planTier={planTier} />
              <div className="md:hidden">
                <RecentActivity />
                <div className="mt-6">
                  <TokenizedAssetsPreview />
                </div>
              </div>
              <AIBriefing briefingText={overview?.aiBriefing} activePlans={overview?.activePlans || 0} roiPercent={overview?.roiPercent || 0} />
              <ActivePlans plans={plans} />
              <AllocationDonut allocation={overview?.allocation} />
            </div>
          </div>
        )}
      </div>
    </DashboardShell>
  );
}

export default DashboardPage;
