import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

const audiences = [
  {
    label: 'Individuals',
    description:
      'Access professional portfolio technology designed to make digital assets easier to understand and manage.'
  },
  {
    label: 'Financial Advisors',
    description:
      'Leverage portfolio intelligence and risk management tools to support clients seeking exposure to digital assets.'
  },
  {
    label: 'Investment Professionals',
    description:
      'Access technology designed to support sophisticated digital asset investment strategies and mandates.'
  },
  {
    label: 'Institutions',
    description:
      'Explore technology-driven portfolio management capabilities designed for institutional digital asset strategies.'
  }
];

function AudienceSection() {
  return (
    <section className="bg-navy px-6 py-20 text-paper sm:py-28 lg:px-10">
      <div className="mx-auto max-w-5xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="font-display text-3xl sm:text-4xl"
        >
          Built for a New Generation of Investors
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="mt-4 max-w-xl text-[15px] leading-relaxed text-paper/70"
        >
          QuantX is designed for individuals and institutions seeking a more structured approach
          to digital asset portfolio management.
        </motion.p>

        <div className="mt-12 divide-y divide-paper/10 border-y border-paper/10">
          {audiences.map((a, i) => (
            <motion.div
              key={a.label}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="flex flex-col gap-2 py-6 sm:flex-row sm:items-baseline sm:gap-8"
            >
              <span className="w-full shrink-0 font-mono text-[12px] uppercase tracking-wide text-gold sm:w-52">
                {a.label}
              </span>
              <p className="text-[14px] leading-relaxed text-paper/75">{a.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="mt-10"
        >
          <Link
            to="/investment-solutions"
            className="inline-flex items-center rounded-sm bg-gold px-6 py-3 text-sm font-medium text-ink transition-opacity hover:opacity-90"
          >
            Explore Investment Solutions
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

export default AudienceSection;
