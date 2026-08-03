import { motion } from 'motion/react';

const capabilities = [
  'Risk Assessment',
  'Market Analysis',
  'Portfolio Optimization',
  'Performance Monitoring',
  'Opportunity Identification',
  'Continuous Portfolio Review'
];

function TechnologyBehindStrategy() {
  return (
    <section className="bg-white px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-5xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="font-display text-3xl text-[#1a1a1a] sm:text-4xl"
        >
          Powerful Technology. Human-Centered Purpose.
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="mt-6 max-w-2xl space-y-3 text-[15px] leading-relaxed text-[#1a1a1a]/70"
        >
          <p>Technology alone does not create successful outcomes. What matters is how it is used.</p>
          <p>
            QuantSolutions uses advanced portfolio intelligence systems to process large amounts
            of market information, identify emerging opportunities, and support disciplined
            investment decisions.
          </p>
          <p>The goal is not to replace sound investment principles. The goal is to strengthen them.</p>
        </motion.div>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {capabilities.map((cap, i) => (
            <motion.div
              key={cap}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="rounded-xl bg-bg-base px-4 py-4 text-center text-[13px] font-medium text-[#1a1a1a]"
            >
              {cap}
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-10 text-[15px] font-medium text-[#1a1a1a]"
        >
          Technology should help investors make better decisions. Not more complicated ones.
        </motion.p>
      </div>
    </section>
  );
}

export default TechnologyBehindStrategy;
