import { motion } from 'motion/react';

const features = [
  {
    n: '01',
    title: 'AI-Powered Portfolio Management',
    description:
      'Our technology analyzes market conditions and portfolio risk to support intelligent, data-driven portfolio management.'
  },
  {
    n: '02',
    title: 'Rules-Based Risk Management',
    description:
      'Predefined rules and portfolio constraints help keep investment strategies aligned with established risk parameters.'
  },
  {
    n: '03',
    title: 'Real-Time Market Intelligence',
    description:
      'Monitor market conditions, volatility, liquidity, and other relevant indicators that influence portfolio positioning.'
  },
  {
    n: '04',
    title: 'Personalized Investment Experience',
    description:
      'Our onboarding process is designed to understand your objectives and risk preferences, helping create a more tailored investment experience.'
  },
  {
    n: '05',
    title: 'Continuous Monitoring',
    description:
      'Portfolios are continuously monitored to identify changing market conditions and potential risk events.'
  },
  {
    n: '06',
    title: 'Human Oversight',
    description:
      'Technology does the heavy lifting, while human oversight and carefully selected partners help support a responsible and reliable investment experience.'
  }
];

function ProfessionalIntelligence() {
  return (
    <section className="border-t border-ink/[0.08] bg-paper-raised px-6 py-20 sm:py-28 lg:px-10">
      <div className="mx-auto max-w-5xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="font-display text-3xl text-ink sm:text-4xl"
        >
          What QuantX Does
        </motion.h2>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2">
          {features.map((feature, i) => (
            <motion.div
              key={feature.n}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="border-t border-ink/[0.08] py-6 pr-6"
            >
              <span className="font-mono text-[12px] text-gold">{feature.n}</span>
              <h3 className="mt-2 text-base font-medium text-ink">{feature.title}</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-ink/65">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProfessionalIntelligence;
