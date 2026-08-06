import { useEffect, useState } from 'react';
import api from '../lib/api';
import Sidebar from '../components/dashboard/Sidebar';
import BottomNav from '../components/dashboard/BottomNav';

const PAGE_SIZE = 20;

const currencyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0
});

export default function ActivityPage() {
  const [page, setPage] = useState(1);
  const [items, setItems] = useState([]);
  const [totalCount, setTotalCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);

    api
      .get('/activity', { params: { limit: PAGE_SIZE, page } })
      .then((res) => {
        if (cancelled) return;
        setItems(res.data.items ?? res.data);
        setTotalCount(res.data.totalCount ?? (res.data.items ?? res.data).length);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [page]);

  const totalPages = Math.max(1, Math.ceil(totalCount / PAGE_SIZE));

  return (
    <div className="min-h-screen flex bg-bg-base">
      <Sidebar />
      <main className="flex-1 px-5 md:px-7 py-6 pb-24 md:pb-6">
        <h1 className="font-display text-xl font-medium text-brand-black mb-5">All activity</h1>

        {loading ? (
          <p className="text-sm text-gray-500">Loading…</p>
        ) : (
          <>
            <div className="flex flex-col gap-2 mb-6">
              {items.map((item) => {
                const isPositive = item.amount >= 0;
                return (
                  <div
                    key={item.id}
                    className="flex items-center justify-between bg-brand-offwhite rounded-lg px-4 py-3"
                  >
                    <div>
                      <p className="text-sm text-brand-black">{item.description}</p>
                      <p className="text-xs text-gray-500 font-mono">{item.date}</p>
                    </div>
                    <p
                      className={`font-mono text-sm ${
                        isPositive ? 'text-brand-positive' : 'text-gray-500'
                      }`}
                    >
                      {isPositive ? '+' : ''}
                      {currencyFormatter.format(item.amount)}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="text-xs font-medium text-brand-black disabled:text-gray-300"
              >
                ← Previous
              </button>
              <span className="text-xs text-gray-500 font-mono">
                Page {page} of {totalPages}
              </span>
              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="text-xs font-medium text-brand-black disabled:text-gray-300"
              >
                Next →
              </button>
            </div>
          </>
        )}
      </main>
      <BottomNav />
    </div>
  );
}
