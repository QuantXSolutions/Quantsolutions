import { useEffect, useState } from 'react';
import api from '../lib/api';

/**
 * NOTE: endpoint paths below are placeholders based on the naming pattern
 * seen in the existing adminRoutes.js (e.g. /admin/plan-selections).
 * Confirm the real client-facing (non-admin) route names in your backend
 * before wiring this up, likely something like /investments/me,
 * /activity?limit=4, /profile/me. Adjust the paths in the three calls
 * below to match whatever your backend actually exposes.
 */
export default function useDashboardData() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const [summaryRes, activityRes, profileRes] = await Promise.all([
          api.get('/investments/me'),
          api.get('/activity', { params: { limit: 4 } }),
          api.get('/profile/me')
        ]);

        if (cancelled) return;

        setData({
          summary: summaryRes.data,
          activity: activityRes.data.items ?? activityRes.data,
          activityTotalCount: activityRes.data.totalCount ?? (activityRes.data.items ?? activityRes.data).length,
          profile: profileRes.data
        });
      } catch (err) {
        if (!cancelled) setError(err);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  return { data, loading, error };
}
