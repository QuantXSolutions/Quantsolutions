import { PieChart, Pie, Cell } from 'recharts';

const CATEGORY_CONFIG = [
  { key: 'realEstate', label: 'Real estate', color: '#F2B705' },
  { key: 'crypto', label: 'Crypto', color: '#232323' },
  { key: 'stocks', label: 'Stocks', color: '#7A9E3A' },
  { key: 'renewable', label: 'Renewable energy', color: '#5B7C99' },
  { key: 'privateCredit', label: 'Private credit', color: '#B8734A' }
];

/**
 * allocation: object like { realEstate: 30, crypto: 20, stocks: 25,
 * renewable: 15, privateCredit: 10 }, values are percentages that
 * should sum to 100.
 */
export default function AssetAllocation({ allocation }) {
  const data = CATEGORY_CONFIG.filter((c) => allocation[c.key] > 0).map((c) => ({
    ...c,
    value: allocation[c.key]
  }));

  if (data.length === 0) return null;

  return (
    <div>
      <p className="text-sm text-gray-500 mb-2.5">Asset allocation</p>
      <div className="bg-brand-offwhite rounded-xl p-3.5 flex items-center gap-4 md:block">
        <div className="w-[76px] h-[76px] md:w-24 md:h-24 md:mx-auto md:mb-3 shrink-0">
          <PieChart width={76} height={76} className="md:hidden">
            <Pie data={data} dataKey="value" innerRadius={20} outerRadius={38} startAngle={90} endAngle={450}>
              {data.map((entry) => (
                <Cell key={entry.key} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
          <PieChart width={96} height={96} className="hidden md:block">
            <Pie data={data} dataKey="value" innerRadius={26} outerRadius={48} startAngle={90} endAngle={450}>
              {data.map((entry) => (
                <Cell key={entry.key} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </div>
        <div className="flex flex-col gap-1.5 flex-1">
          {data.map((entry) => (
            <div key={entry.key} className="flex items-center justify-between text-[11px]">
              <span className="flex items-center gap-1.5 text-brand-black">
                <span
                  className="w-1.5 h-1.5 rounded-sm shrink-0"
                  style={{ backgroundColor: entry.color }}
                />
                {entry.label}
              </span>
              <span className="font-mono text-gray-500">{entry.value}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
