import { useEffect, useState } from 'react';
import { useAuth } from '../hooks/useAuth.js';
import { getTransactionsRequest } from '../api/transactionApi.js';
import { formatCurrency } from '../utils/formatCurrency.js';
import { formatDate } from '../utils/formatDate.js';
import DashboardShell from '../components/dashboard/DashboardShell.jsx';
import Loader from '../components/common/Loader.jsx';

const PAGE_SIZE = 15;

const statusStyles = {
  approved: 'bg-green-100 text-green-800',
  pending: 'bg-yellow-100 text-yellow-900',
  rejected: 'bg-red-100 text-red-800'
};

function ActivityPage() {
  const { user } = useAuth();
  const [transactions, setTransactions] = useState([]);
  const [totalCount, setTotalCount] = useState(0);
  const [page, setPage] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    getTransactionsRequest({ limit: PAGE_SIZE, offset: page * PAGE_SIZE })
      .then(({ data }) => {
        if (!isMounted) return;
        setTransactions(data.transactions || []);
        setTotalCount(data.totalCount || 0);
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });
    return () => {
      isMounted = false;
    };
  }, [page]);

  const totalPages = Math.max(Math.ceil(totalCount / PAGE_SIZE), 1);

  return (
    <DashboardShell user={user}>
      <div className="px-4 py-6 sm:px-6 md:px-10 md:py-10">
        <h1 className="font-display text-2xl font-medium text-brand-black">All Activity</h1>
        <p className="mt-1 text-sm text-gray-500">{totalCount} total transactions</p>

        <div className="mt-6 rounded-2xl bg-brand-offwhite p-6">
          {loading ? (
            <Loader label="Loading activity..." />
          ) : transactions.length === 0 ? (
            <p className="py-8 text-center text-sm text-gray-400">No activity yet.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-black/10 text-xs uppercase tracking-wider text-gray-500">
                    <th className="py-3 pr-4">Reference</th>
                    <th className="py-3 pr-4">Type</th>
                    <th className="py-3 pr-4">Amount</th>
                    <th className="py-3 pr-4">Status</th>
                    <th className="py-3 pr-4">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {transactions.map((tx) => (
                    <tr key={tx.id} className="border-b border-black/10">
                      <td className="py-3 pr-4 font-mono text-xs text-gray-500">{tx.reference}</td>
                      <td className="py-3 pr-4 capitalize text-brand-black">{tx.type}</td>
                      <td className="py-3 pr-4 font-mono font-medium text-brand-black">
                        {formatCurrency(tx.amount)}
                      </td>
                      <td className="py-3 pr-4">
                        <span
                          className={`rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${
                            statusStyles[tx.status] || 'bg-gray-100 text-gray-700'
                          }`}
                        >
                          {tx.status}
                        </span>
                      </td>
                      <td className="py-3 pr-4 text-gray-500">{formatDate(tx.createdAt)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {totalPages > 1 && (
            <div className="mt-6 flex items-center justify-between text-sm text-gray-600">
              <button
                className="btn btn-outline disabled:opacity-40"
                disabled={page === 0}
                onClick={() => setPage((p) => Math.max(p - 1, 0))}
              >
                Previous
              </button>
              <span>
                Page {page + 1} of {totalPages}
              </span>
              <button
                className="btn btn-outline disabled:opacity-40"
                disabled={page + 1 >= totalPages}
                onClick={() => setPage((p) => Math.min(p + 1, totalPages - 1))}
              >
                Next
              </button>
            </div>
          )}
        </div>
      </div>
    </DashboardShell>
  );
}

export default ActivityPage;
