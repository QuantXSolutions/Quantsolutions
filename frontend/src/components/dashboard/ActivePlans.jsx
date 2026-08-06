const currencyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0
});

function PlanCard({ name, value, fullWidth }) {
  return (
    <div className={`bg-brand-offwhite rounded-lg p-3.5 ${fullWidth ? 'col-span-2' : ''}`}>
      <p className="text-sm text-gray-500 mb-0.5">{name}</p>
      <p className="font-mono text-lg font-medium text-brand-black">
        {currencyFormatter.format(value)}
      </p>
    </div>
  );
}

/**
 * plans: array of { id, name, value }
 * - 1 plan: renders full-width, no grid
 * - 2+ plans: 2-column grid, wraps naturally for 3+
 */
export default function ActivePlans({ plans }) {
  if (!plans || plans.length === 0) return null;

  const isSinglePlan = plans.length === 1;

  return (
    <div className="mb-5">
      <p className="text-sm text-gray-500 mb-2.5">Active plans</p>
      {isSinglePlan ? (
        <PlanCard {...plans[0]} fullWidth />
      ) : (
        <div className="grid grid-cols-2 gap-2.5">
          {plans.map((plan) => (
            <PlanCard key={plan.id} {...plan} />
          ))}
        </div>
      )}
    </div>
  );
}
