import { Link } from 'react-router-dom';

const currencyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0
});

/**
 * items: already capped to 4 by the API call (fetched with limit=4).
 * totalCount: the real total across all history, used only to decide
 * whether "View all activity" should render, never used to slice here.
 */
export default function RecentActivity({ items, totalCount }) {
  return (
    <div className="mb-5">
      <p className="text-sm text-gray-500 mb-2.5">Recent activity</p>
      <div className="flex flex-col gap-2">
        {items.map((item) => {
          const isPositive = item.amount >= 0;
          return (
            <div
              key={item.id}
              className="flex items-center justify-between bg-brand-offwhite rounded-lg px-3.5 py-2.5"
            >
              <p className="text-sm text-brand-black">{item.description}</p>
              <p
                className={`font-mono text-xs ${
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
      {totalCount > items.length && (
        <Link
          to="/activity"
          className="inline-block mt-3 text-xs font-medium text-brand-black hover:text-brand-yellowDark transition-colors"
        >
          View all activity →
        </Link>
      )}
    </div>
  );
}
