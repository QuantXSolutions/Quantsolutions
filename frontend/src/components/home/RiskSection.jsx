import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

const points = [
  'Rules-based portfolio constraints',
  'Diversification',
  'Volatility monitoring',
  'Liquidity monitoring',
  'Position limits',
  'Continuous portfolio monitoring',
  'Defined risk parameters',
  'Transparent decision records'
];

function RiskSection() {
  return (
    <section className="border-t border-ink/[0.08] bg-paper-raised px-6 py-20 sm:py-28 lg:px-10">
      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-12 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-display text-3xl text-ink sm:text-4xl">Built With Risk in Mind</h2>
          <p className="mt-5 text-[15px] leading-relaxed text-ink/70">
            Digital assets can be highly volatile. QuantX does not eliminate investment risk or
            guarantee returns. Instead, our approach is designed to help investors manage risk
            through structured portfolio rules, diversification, continuous monitoring, and
            defined investment parameters.
          </p>
          <p className="mt-5 font-display text-lg text-ink">
            Better technology does not remove risk.{' '}
            <span className="text-gold">It helps you manage it more intelligently.</span>
          </p>
          <Link
            to="/our-approach"
            className="mt-6 inline-flex items-center gap-2 border-b border-ink/25 pb-1 text-sm font-medium text-ink transition-colors hover:border-gold hover:text-gold"
          >
            Discover Our Approach
          </Link>
        </motion.div>

        <motion.ul
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="divide-y divide-ink/[0.08] border-y border-ink/[0.08]"
        >
          {points.map((point) => (
            <li key={point} className="flex items-center gap-3 py-3.5">
              <span className="flex h-4 w-4 shrink-0 items-center justify-center border border-gold">
                <span className="h-1.5 w-1.5 bg-gold" />
              </span>
              <span className="text-[14px] text-ink/80">{point}</span>
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}

export default RiskSection;
