import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { formatCurrency } from '../../utils/formatCurrency.js';

const CATEGORY_COLORS = {
  'real estate': '#F2B705',
  crypto: '#232323',
  stocks: '#7A9E3A',
  'renewable energy': '#5B7C99',
  'private credit': '#B8734A'
};
const FALLBACK_COLOR = '#6B7280';

function colorFor(label) {
  return CATEGORY_COLORS[label?.toLowerCase()] || FALLBACK_COLOR;
}

function AllocationDonut({ allocation }) {
  if (!allocation || allocation.length === 0) {
    return (
      <div className="rounded-2xl bg-brand-offwhite p-6 text-sm text-gray-400">
        No allocation data yet.
      </div>
    );
  }

  const total = allocation.reduce((sum, a) => sum + a.value, 0);

  return (
    <div className="rounded-2xl bg-brand-offwhite p-6">
      <h3 className="mb-4 text-sm text-gray-600">Asset allocation</h3>
      {/* Side-by-side on mobile to save vertical space; can stack from sm up */}
      <div className="flex flex-row items-center gap-6 sm:flex-col sm:items-stretch">
        <div className="h-36 w-36 shrink-0 sm:mx-auto">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={allocation}
                dataKey="value"
                nameKey="label"
                innerRadius={40}
                outerRadius={64}
                paddingAngle={2}
                stroke="#FAFAF8"
                strokeWidth={2}
              >
                {allocation.map((entry) => (
                  <Cell key={entry.label} fill={colorFor(entry.label)} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  background: '#FFFFFF',
                  border: '1px solid #0000001a',
                  borderRadius: 8,
                  color: '#0A0A0A'
                }}
                formatter={(value) => [formatCurrency(value), 'Value']}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <ul className="flex-1 space-y-2">
          {allocation.map((entry) => (
            <li key={entry.label} className="flex items-center justify-between gap-3 text-sm">
              <span className="flex items-center gap-2 text-brand-black/70">
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-sm"
                  style={{ backgroundColor: colorFor(entry.label) }}
                />
                {entry.label}
              </span>
              <span className="font-mono text-brand-black">
                {total > 0 ? Math.round((entry.value / total) * 100) : 0}%
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default AllocationDonut;
