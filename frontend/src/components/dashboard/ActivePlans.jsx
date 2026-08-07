import { formatCurrency } from '../../utils/formatCurrency.js';

function PlanCard({ plan }) {
  return (
    <div className="rounded-2xl bg-brand-offwhite p-5">
      <p className="text-sm text-gray-500">{plan.planName}</p>
      <p className="mt-1 font-mono text-lg font-medium text-brand-black">
        {formatCurrency(plan.currentValue)}
      </p>
    </div>
  );
}

function ActivePlans({ plans }) {
  if (!plans || plans.length === 0) {
    return (
      <div className="rounded-2xl bg-brand-offwhite p-6 text-sm text-gray-400">
        No active plans yet.
      </div>
    );
  }

  return (
    <div>
      <h3 className="mb-3 font-display text-sm text-gray-600">Active plans</h3>
      {plans.length === 1 ? (
        <PlanCard plan={plans[0]} />
      ) : (
        <div className="grid grid-cols-2 gap-4">
          {plans.map((plan) => (
            <PlanCard key={plan.id} plan={plan} />
          ))}
        </div>
      )}
    </div>
  );
}

export default ActivePlans;
