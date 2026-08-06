const currencyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0
});

export default function SummaryLine({ value, percentChange }) {
  const isPositive = percentChange >= 0;
  const direction = isPositive ? 'up' : 'down';
  const colorClass = isPositive ? 'text-brand-positive' : 'text-brand-negative';

  return (
    <p className="font-display text-lg md:text-xl font-medium text-brand-black leading-snug mb-5 max-w-md">
      Your portfolio is currently at{' '}
      <span className="font-mono font-medium">{currencyFormatter.format(value)}</span>, {direction}{' '}
      <span className={`font-mono font-medium ${colorClass}`}>
        {Math.abs(percentChange).toFixed(1)}%
      </span>{' '}
      this period.
    </p>
  );
}
