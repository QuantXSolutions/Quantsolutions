import { motion } from 'motion/react';

const pillars = [
  {
    title: 'Intelligent Portfolio Management',
    description:
      'Advanced technology helps evaluate thousands of market data points, allowing investment decisions to be supported by analysis rather than emotion.'
  },
  {
    title: 'Diversification First',
    description:
      'Concentrated risk can undermine long-term performance. Our portfolio construction process prioritizes balance, diversification, and resilience across changing market environments.'
  },
  {
    title: 'Continuous Risk Oversight',
    description:
      'Risk management is not a one-time event. It is an ongoing process that continuously evaluates market conditions, portfolio exposure, and changing opportunities.'
  },
  {
    title: 'Transparency At Every Stage',
    description:
      'Investors deserve to understand what is happening with their capital. We believe communication and transparency are essential parts of long-term trust.'
  }
];

function WhyTrustUs() {
  return (
    <section className="bg-bg-base px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-5xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="font-display text-3xl text-[#1a1a1a] sm:text-4xl"
        >
          Trust Is Earned Through Discipline
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[#1a1a1a]/70"
        >
          Successful investing is not about chasing every opportunity. It is about consistently
          making thoughtful decisions over time. That philosophy is at the core of everything we
          do.
        </motion.p>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {pillars.map((pillar, i) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="rounded-2xl bg-white p-6 shadow-sm"
            >
              <div className="h-1.5 w-8 rounded-full bg-brand-green" />
              <h3 className="mt-4 text-lg font-medium text-[#1a1a1a]">{pillar.title}</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-[#1a1a1a]/70">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyTrustUs;
