import { LineChart, Line, XAxis, ResponsiveContainer, Tooltip } from 'recharts';

const currencyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0
});

/**
 * weeklyValues: array of { label: 'Wk1', value: 45000 }
 * Only ever plots real, admin-entered period values. Never render a
 * projected or forecasted point here, this must stay an honest record
 * of what actually happened.
 */
export default function PerformanceChart({ weeklyValues }) {
  return (
    <div className="bg-brand-offwhite rounded-xl p-4 mb-5">
      <div style={{ width: '100%', height: 140 }}>
        <ResponsiveContainer>
          <LineChart data={weeklyValues} margin={{ top: 8, right: 8, bottom: 0, left: 8 }}>
            <XAxis
              dataKey="label"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11, fontFamily: 'JetBrains Mono, monospace', fill: '#888780' }}
            />
            <Tooltip
              formatter={(value) => currencyFormatter.format(value)}
              contentStyle={{
                fontSize: 12,
                fontFamily: 'JetBrains Mono, monospace',
                borderRadius: 8,
                border: '1px solid #D3D1C7'
              }}
            />
            <Line
              type="monotone"
              dataKey="value"
              stroke="#F2B705"
              strokeWidth={2.5}
              dot={false}
              activeDot={{ r: 4, fill: '#F2B705', stroke: '#FAFAF8', strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
