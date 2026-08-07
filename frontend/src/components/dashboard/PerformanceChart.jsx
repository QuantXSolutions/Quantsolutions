import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Dot } from 'recharts';
import { formatCurrency } from '../../utils/formatCurrency.js';

// Only the final point gets a visible dot, marking the most recently
// recorded value. Every other point is invisible — this is a real,
// fully-recorded series, never a forecast, so there's nothing to
// suggest is "in progress" partway along the line.
function EndDot(props) {
  const { cx, cy, index, dataLength } = props;
  if (index !== dataLength - 1) return null;
  return <Dot cx={cx} cy={cy} r={5} fill="#F2B705" stroke="#FAFAF8" strokeWidth={2} />;
}

function PerformanceChart({ growthSeries }) {
  if (!growthSeries || growthSeries.length === 0) {
    return (
      <div className="flex h-64 items-center justify-center rounded-2xl bg-brand-offwhite text-sm text-gray-400">
        No recorded performance yet.
      </div>
    );
  }

  const dataLength = growthSeries.length;

  return (
    <div className="rounded-2xl bg-brand-offwhite p-6">
      <h3 className="font-display text-base font-medium text-brand-black">Performance</h3>
      <div className="mt-4 h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={growthSeries}>
            <CartesianGrid stroke="#00000014" strokeDasharray="4 4" vertical={false} />
            <XAxis
              dataKey="label"
              tick={{ fill: '#6B7280', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: '#6B7280', fontSize: 11, fontFamily: 'JetBrains Mono' }}
              axisLine={false}
              tickLine={false}
              width={70}
              tickFormatter={(v) => formatCurrency(v)}
            />
            <Tooltip
              contentStyle={{
                background: '#FFFFFF',
                border: '1px solid #0000001a',
                borderRadius: 8,
                color: '#0A0A0A',
                fontFamily: 'JetBrains Mono'
              }}
              formatter={(value) => [formatCurrency(value), 'Value']}
            />
            <Line
              type="monotone"
              dataKey="value"
              stroke="#F2B705"
              strokeWidth={2}
              dot={<EndDot dataLength={dataLength} />}
              isAnimationActive={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default PerformanceChart;
