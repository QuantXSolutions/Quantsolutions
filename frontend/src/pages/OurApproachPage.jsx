import { motion } from 'motion/react';
import PageHero from '../components/ui/PageHero.jsx';
import Timeline from '../components/ui/Timeline.jsx';

const steps = [
  {
    number: '01',
    title: 'Understand',
    description:
      'We begin by understanding your investment objectives, preferences, and risk requirements. Our personalized onboarding process helps establish the parameters that guide your investment experience.'
  },
  {
    number: '02',
    title: 'Build',
    description:
      'Our technology uses your selected objectives and risk parameters to help construct a portfolio aligned with your investment strategy. Diversification and predefined portfolio constraints are incorporated into the portfolio management process.'
  },
  {
    number: '03',
    title: 'Analyze',
    description:
      'Our systems monitor relevant market conditions, including volatility, liquidity, market structure, and other signals. We combine off-chain market data with on-chain information and risk metrics to develop a broader view of the digital asset environment.'
  },
  {
    number: '04',
    title: 'Monitor',
    description:
      'Portfolios are continuously monitored against predefined risk parameters. The system evaluates changes in market conditions and portfolio positioning to identify situations that may require attention.'
  },
  {
    number: '05',
    title: 'Manage',
    description:
      'When relevant signals cross predefined thresholds, the system can propose portfolio adjustments within established guardrails. Portfolio decisions are designed to remain within defined risk parameters and investment constraints.'
  },
  {
    number: '06',
    title: 'Explain',
    description:
      'Transparency is fundamental to our approach. Material portfolio changes are documented with clear, human-readable explanations that help users understand the factors influencing portfolio positioning.'
  }
];

const techModules = [
  {
    title: 'Artificial Intelligence',
    description: 'Machine learning models help analyze market conditions and support portfolio management.'
  },
  {
    title: 'Market Intelligence',
    description: 'The platform combines market prices, order books, on-chain activity, liquidity, volatility, and other relevant data.'
  },
  {
    title: 'Portfolio Optimization',
    description: 'Portfolio strategies balance growth objectives with downside risk while enforcing diversification and predefined constraints.'
  },
  {
    title: 'Secure Infrastructure',
    description: 'The platform is built on secure cloud infrastructure with controlled access and robust security practices.'
  },
  {
    title: 'Human Oversight',
    description: 'Technology supports the investment process while human oversight and carefully selected partners remain part of our broader operating framework.'
  }
];

const riskPoints = [
  'Rules-based portfolio constraints',
  'Diversification',
  'Volatility monitoring',
  'Liquidity monitoring',
  'Position limits',
  'Continuous portfolio monitoring',
  'Defined risk parameters',
  'Transparent decision records'
];

function Reveal({ children, delay = 0, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function OurApproachPage() {
  return (
    <div className="bg-app-bg font-sans text-white antialiased">
      <PageHero eyebrow="Our Approach" heading="Intelligent Technology. Disciplined Risk Management.">
        <p>
          QuantX combines artificial intelligence, machine learning, market intelligence, and
          professional portfolio management principles to create a structured approach to digital
          asset investing.
        </p>
        <p>
          Our technology is designed to simplify the user experience while applying sophisticated
          processes behind the scenes.
        </p>
      </PageHero>

      <section className="border-b border-white/10 bg-white/[0.03] px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-[88rem]">
          <Reveal>
            <h2 className="mb-12 text-2xl font-medium text-white sm:text-3xl">
              The Six-Step Process
            </h2>
          </Reveal>
          <Timeline steps={steps} />
        </div>
      </section>

      <section className="border-b border-white/10 bg-app-bg px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-[88rem]">
          <Reveal>
            <h2 className="text-2xl font-medium text-white sm:text-3xl">Our Technology</h2>
          </Reveal>
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {techModules.map((mod, i) => (
              <motion.div
                key={mod.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
              >
                <div className="h-1.5 w-8 rounded-full bg-gold" />
                <h3 className="mt-4 text-base font-medium text-white">{mod.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-white/60">
                  {mod.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-white/10 bg-white/[0.03] px-6 py-20 sm:py-24">
        <div className="mx-auto grid max-w-[88rem] grid-cols-1 gap-12 lg:grid-cols-2">
          <Reveal>
            <h2 className="text-2xl font-medium text-white sm:text-3xl">
              Designed With Risk in Mind
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-white/65">
              Digital assets can experience significant volatility. QuantX does not guarantee
              investment returns or eliminate the risk of loss. Our approach is designed to help
              manage risk through the following:
            </p>
            <p className="mt-5 font-medium text-white">
              A disciplined approach to navigating digital assets.
            </p>
          </Reveal>

          <motion.ul
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="divide-y divide-black/[0.08] border-y border-white/10"
          >
            {riskPoints.map((point) => (
              <li key={point} className="flex items-center gap-3 py-3.5">
                <span className="flex h-4 w-4 shrink-0 items-center justify-center border border-gold">
                  <span className="h-1.5 w-1.5 bg-gold" />
                </span>
                <span className="text-[14px] text-white/75">{point}</span>
              </li>
            ))}
          </motion.ul>
        </div>
      </section>

      <section className="bg-black px-6 py-20 text-white sm:py-24">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <h2 className="text-2xl font-medium sm:text-3xl">Security and Infrastructure</h2>
            <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-white/70">
              <p>Security is fundamental to the QuantX platform.</p>
              <p>
                We use secure infrastructure, controlled access, multi-factor authentication,
                hardware-backed key management, monitoring, and audit trails to support the
                protection and resilience of our systems.
              </p>
              <p>
                Our infrastructure is designed to evolve with the digital asset ecosystem while
                maintaining strong operational controls.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

export default OurApproachPage;
