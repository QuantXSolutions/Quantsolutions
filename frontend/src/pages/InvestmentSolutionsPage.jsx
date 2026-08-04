import { motion } from 'motion/react';
import PageHero from '../components/ui/PageHero.jsx';

const retailModes = [
  {
    title: 'Wealth Accumulation',
    description:
      'Build and manage a digital asset portfolio around your short-term and long-term financial objectives. Following onboarding, we assess your objectives and risk preferences, then use our technology to help create a personalized portfolio aligned with your selected parameters. Your portfolio is continuously monitored, with clear updates designed to help you understand its performance and positioning over time.'
  },
  {
    title: 'Digital Asset Management',
    description:
      'Manage your digital assets through a structured and rules-based approach. Whether you are investing toward education, long-term financial goals, or your future, QuantX provides technology designed to help you navigate digital asset portfolio management.'
  },
  {
    title: 'Long-Term Financial Planning',
    description:
      'Digital assets may serve as a complementary component of a broader investment strategy. QuantX provides technology designed to support disciplined portfolio management over time, while recognizing that digital assets remain subject to significant market volatility and the potential for loss.'
  }
];

const institutionalAudiences = [
  {
    label: 'Financial Advisors',
    description:
      'QuantX provides technology that financial advisors can use to support clients seeking structured exposure to digital assets. Advisors can leverage portfolio construction, analytics, and rules-based risk management tools to support investment strategies aligned with individual client objectives and risk preferences.'
  },
  {
    label: 'Investment Professionals',
    description:
      'QuantX helps investment professionals evaluate and manage digital asset strategies through AI-powered portfolio analytics and active portfolio management capabilities. Our technology is designed to support sophisticated investment mandates while maintaining defined risk parameters and operational controls.'
  },
  {
    label: 'Institutional Investors',
    description:
      'Institutional investors can explore technology-driven portfolio management designed to support digital asset investment strategies. QuantX can support institutional mandates and retirement-oriented investment structures, subject to applicable regulations, permissions, and jurisdictional requirements.'
  },
  {
    label: 'Pension and Retirement Plans',
    description:
      'Digital assets may serve as a complementary allocation within a broader investment strategy, subject to investment mandates, risk tolerance, and applicable regulatory requirements. QuantX provides technology designed to help institutional investors evaluate, diversify, and manage digital asset strategies through a structured and rules-based approach.'
  }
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

function InvestmentSolutionsPage() {
  return (
    <div className="bg-app-bg font-sans text-white antialiased">
      <PageHero eyebrow="Investment Solutions" heading="Digital Wealth Management, Built Around Your Goals">
        <p>
          QuantX provides technology designed to help individuals and institutions access and
          manage digital asset portfolios through a structured, rules-based approach.
        </p>
        <p>
          Whether your objective is long-term wealth accumulation, portfolio diversification, or
          institutional digital asset exposure, QuantX combines AI-powered technology with
          disciplined portfolio management principles.
        </p>
      </PageHero>

      <section className="border-b border-white/10 bg-white/[0.03] px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-[88rem]">
          <Reveal>
            <p className="font-mono text-[12px] uppercase tracking-[0.15em] text-gold">
              For Retail Investors
            </p>
            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-white/65">
              Access technology and portfolio management capabilities that have traditionally
              been more accessible to high-net-worth individuals and institutions. QuantX is
              designed to make digital asset portfolio management simpler and more intuitive,
              helping you understand your portfolio and stay informed about its positioning.
            </p>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-4 lg:grid-cols-3">
            {retailModes.map((mode, i) => (
              <motion.div
                key={mode.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.55, delay: i * 0.08 }}
                className="rounded-2xl border border-white/10 p-7"
              >
                <h3 className="text-lg font-medium text-white">{mode.title}</h3>
                <p className="mt-3 text-[14px] leading-relaxed text-white/60">
                  {mode.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy px-6 py-20 text-white sm:py-24">
        <div className="mx-auto max-w-[88rem]">
          <Reveal>
            <p className="font-mono text-[12px] uppercase tracking-[0.15em] text-gold">
              For Advisors &amp; Institutions
            </p>
            <h2 className="mt-3 text-2xl font-medium sm:text-3xl">
              Built for Professional and Institutional Mandates
            </h2>
          </Reveal>

          <div className="mt-10 divide-y divide-white/10 border-y border-white/10">
            {institutionalAudiences.map((a, i) => (
              <motion.div
                key={a.label}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className="flex flex-col gap-2 py-7 sm:flex-row sm:gap-10"
              >
                <span className="w-full shrink-0 font-mono text-[12px] uppercase tracking-wide text-gold sm:w-56">
                  {a.label}
                </span>
                <p className="max-w-2xl text-[14px] leading-relaxed text-white/75">
                  {a.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default InvestmentSolutionsPage;
