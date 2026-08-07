import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getTransactionsRequest } from '../../api/transactionApi.js';
import { formatCurrency } from '../../utils/formatCurrency.js';
import { formatRelativeTime } from '../../utils/formatRelativeTime.js';

const statusStyles = {
  approved: 'bg-green-100 text-green-800',
  pending: 'bg-yellow-100 text-yellow-900',
  rejected: 'bg-red-100 text-red-800'
};

function RecentActivity() {
  const [transactions, setTransactions] = useState([]);
  const [totalCount, setTotalCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    getTransactionsRequest({ limit: 4 })
      .then(({ data }) => {
        if (!isMounted) return;
        setTransactions(data.transactions || []);
        setTotalCount(data.totalCount || 0);
      })
      .catch(() => {
        if (isMounted) {
          setTransactions([]);
          setTotalCount(0);
        }
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div>
      <h3 className="mb-3 text-sm text-gray-600">Recent activity</h3>

      {loading ? (
        <p className="text-sm text-gray-400">Loading...</p>
      ) : transactions.length === 0 ? (
        <p className="text-sm text-gray-400">No activity yet.</p>
      ) : (
        <div className="space-y-2">
          {transactions.map((tx) => (
            <div
              key={tx.id}
              className="flex items-center justify-between gap-3 rounded-xl bg-brand-offwhite px-4 py-3.5"
            >
              <span className="text-sm capitalize text-brand-black">{tx.type}</span>
              <div className="flex items-center gap-3">
                <span className="font-mono text-sm text-brand-black">
                  {tx.type === 'withdrawal' ? '-' : '+'}
                  {formatCurrency(tx.amount)}
                </span>
                <span className="text-xs text-gray-400">{formatRelativeTime(tx.createdAt)}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {totalCount > 4 && (
        <Link
          to="/dashboard/activity"
          className="mt-3 inline-block text-sm font-medium text-brand-yellowDark hover:underline"
        >
          View all activity
        </Link>
      )}
    </div>
  );
}

export default RecentActivity;
