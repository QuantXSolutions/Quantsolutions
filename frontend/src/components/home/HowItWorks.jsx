import { motion } from 'motion/react';

const steps = [
  {
    number: '01',
    title: 'Fund Your Account',
    description:
      'Once your account is funded, our systems begin evaluating current market conditions and portfolio opportunities. Every investment journey begins with understanding where your capital can be positioned most effectively.'
  },
  {
    number: '02',
    title: 'Portfolio Construction',
    description:
      'Our portfolio intelligence systems analyze risk, diversification requirements, and market opportunities to construct a strategy designed around long-term growth and responsible risk management.'
  },
  {
    number: '03',
    title: 'Active Management',
    description:
      'Markets evolve every day. Your portfolio should not remain static. QuantSolutions continuously monitors changing conditions, evaluates new opportunities, and helps ensure portfolios remain aligned with their intended objectives.'
  },
  {
    number: '04',
    title: 'Transparent Reporting',
    description:
      'You should always understand how your capital is being managed. Our reporting framework provides visibility into performance, portfolio positioning, and important portfolio updates.'
  }
];

function HowItWorks() {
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
          A Disciplined Process Designed Around Your Capital
        </motion.h2>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="rounded-2xl bg-bg-base p-6"
            >
              <span className="font-display text-sm text-brand-green">{step.number}</span>
              <h3 className="mt-2 text-lg font-medium text-[#1a1a1a]">{step.title}</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-[#1a1a1a]/70">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;
