import { useMemo, useState } from 'react';
import { ResponsiveContainer, LineChart, Line, XAxis, Tooltip, Dot } from 'recharts';

// Only the final point gets a visible static dot, marking the most
// recently recorded value. Every other point is invisible unless it's
// the actively-touched one (handled separately via activeDot below) —
// this is a real, fully-recorded series, never a forecast, so there's
// nothing to suggest is "in progress" partway along the line.
function EndDot(props) {
  const { cx, cy, index, dataLength } = props;
  if (index !== dataLength - 1) return null;
  return <Dot cx={cx} cy={cy} r={5} fill="#F2B705" stroke="#FAFAF8" strokeWidth={2} />;
}

// Renders nothing itself — its only job is to report which point is
// currently under the user's finger/cursor back up to the parent, so the
// big percentage figure above the chart can update live while scrubbing.
function ActiveIndexReporter({ active, payload, onActive }) {
  const index = active && payload && payload[0] ? payload[0].payload.index : null;
  // Reporting during render (not in an effect) is intentional here: this
  // runs inside Recharts' own render pass on every mouse/touch move, and
  // deferring to an effect would visibly lag the scrub by a frame.
  onActive(index);
  return null;
}

function PerformanceChart({ growthSeries }) {
  const [activeIndex, setActiveIndex] = useState(null);

  const data = useMemo(() => {
    if (!growthSeries) return [];
    return growthSeries.map((point, index, arr) => {
      const prev = arr[index - 1];
      const changePercent = prev && prev.value !== 0
        ? Number((((point.value - prev.value) / prev.value) * 100).toFixed(2))
        : null;
      return { ...point, index, changePercent };
    });
  }, [growthSeries]);

  if (!data.length) {
    return (
      <div className="flex h-40 items-center justify-center rounded-2xl bg-brand-offwhite text-sm text-gray-400">
        No recorded performance yet.
      </div>
    );
  }

  const latestIndex = data.length - 1;
  const displayIndex = activeIndex ?? latestIndex;
  const displayPoint = data[displayIndex];
  const isScrubbing = activeIndex !== null && activeIndex !== latestIndex;
  const changePercent = displayPoint.changePercent;
  const isPositive = (changePercent ?? 0) >= 0;

  return (
    <div className="rounded-2xl bg-brand-offwhite p-5">
      <div className="flex items-baseline justify-between">
        <h3 className="font-display text-sm font-medium text-brand-black">Performance</h3>
        <span className="text-xs text-gray-400">{isScrubbing ? displayPoint.label : 'This period'}</span>
      </div>

      <p className="mt-1 font-mono text-2xl font-medium">
        {changePercent === null ? (
          <span className="text-gray-400">—</span>
        ) : (
          <span className={isPositive ? 'text-brand-positive' : 'text-brand-negative'}>
            {isPositive ? '+' : ''}
            {changePercent}%
          </span>
        )}
      </p>

      <div className="mt-3 h-32 touch-pan-y">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: 8 }}>
            <XAxis
              dataKey="label"
              tick={{ fill: '#9CA3AF', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              interval="preserveStartEnd"
            />
            <Tooltip
              content={<ActiveIndexReporter onActive={setActiveIndex} />}
              cursor={{ stroke: '#F2B705', strokeOpacity: 0.35, strokeWidth: 1 }}
            />
            <Line
              type="monotone"
              dataKey="value"
              stroke="#F2B705"
              strokeWidth={2.5}
              dot={<EndDot dataLength={data.length} />}
              activeDot={{ r: 6, fill: '#F2B705', stroke: '#FAFAF8', strokeWidth: 2 }}
              isAnimationActive={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default PerformanceChart;
