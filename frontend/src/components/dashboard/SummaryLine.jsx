import { formatCurrency } from '../../utils/formatCurrency.js';

function SummaryLine({ portfolioValue, roiPercent }) {
  const isPositive = roiPercent >= 0;
  return (
    <p className="text-lg text-brand-black sm:text-xl">
      Your portfolio is currently at{' '}
      <span className="font-mono font-medium">{formatCurrency(portfolioValue)}</span>,{' '}
      {isPositive ? 'up' : 'down'}{' '}
      <span className={`font-mono font-medium ${isPositive ? 'text-brand-positive' : 'text-brand-negative'}`}>
        {Math.abs(roiPercent)}%
      </span>{' '}
      this period.
    </p>
  );
}

export default SummaryLine;
