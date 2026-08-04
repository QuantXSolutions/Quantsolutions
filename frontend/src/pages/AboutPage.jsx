import { motion } from 'motion/react';
import PageHero from '../components/ui/PageHero.jsx';
import PillButton from '../components/ui/PillButton.jsx';

const whyQuantX = [
  'AI-powered portfolio management',
  'Real-time market intelligence',
  'Portfolio creation and optimization',
  'Rules-based risk management',
  'Secure infrastructure',
  'Institutional-grade integrations',
  'Human oversight'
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

function AboutPage() {
  return (
    <div className="bg-app-bg font-sans text-black antialiased">
      <PageHero eyebrow="About QuantX" heading="Democratizing Access to Digital Wealth">
        <p>
          QuantX is a technology platform built to democratize access to professional,
          rules-based digital asset portfolio management.
        </p>
        <p>
          Traditional financial systems have often limited access to sophisticated investment
          capabilities. QuantX is designed to challenge this model by using artificial
          intelligence and machine learning to make digital asset portfolio management more
          accessible.
        </p>
        <p>
          We combine intelligent automation, professional investment frameworks, human oversight,
          and carefully selected infrastructure partners to create a modern approach to digital
          wealth management.
        </p>
      </PageHero>

      <section className="border-b border-black/[0.08] bg-white px-6 py-20 sm:py-24">
        <div className="mx-auto grid max-w-[88rem] grid-cols-1 gap-12 md:grid-cols-2">
          <Reveal>
            <h2 className="text-2xl font-medium text-black sm:text-3xl">Our Mission</h2>
            <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-black/70">
              <p>
                Our mission is to simplify and democratize access to the world of digital assets,
                making them more accessible and manageable for everyone, regardless of their
                technical knowledge or investment experience.
              </p>
              <p>
                Through our AI-powered platform, we aim to provide an intuitive solution that
                brings professional portfolio management principles and rules-based risk controls
                to a wider audience.
              </p>
              <p>
                Transparency, accessibility, security, and responsible technology are at the heart
                of our approach.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="text-2xl font-medium text-black sm:text-3xl">Our Vision</h2>
            <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-black/70">
              <p>
                Our vision is to become a leading AI-driven platform for digital wealth
                management, recognized for our commitment to transparency, security, and user
                empowerment.
              </p>
              <p>
                We envision a future where more people have access to the tools and technology
                needed to navigate digital assets with greater confidence and clarity.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-b border-black/[0.08] bg-app-bg px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-[88rem]">
          <Reveal>
            <h2 className="text-2xl font-medium text-black sm:text-3xl">Why QuantX</h2>
            <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-black/70">
              QuantX differentiates itself through a compliance-first, AI-powered approach to
              digital asset investing.
            </p>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2">
            {whyQuantX.map((item, i) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.45, delay: i * 0.05 }}
                className="flex items-center gap-3 border-t border-black/[0.08] py-4"
              >
                <span className="font-mono text-[12px] text-gold">{String(i + 1).padStart(2, '0')}</span>
                <span className="text-[15px] text-black">{item}</span>
              </motion.div>
            ))}
          </div>

          <Reveal delay={0.15} className="mt-8">
            <p className="max-w-2xl text-[15px] font-medium text-black">
              The result is a platform designed to make sophisticated digital asset portfolio
              management simpler and more intuitive.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-black px-6 py-20 text-white sm:py-24">
        <div className="mx-auto max-w-[88rem]">
          <Reveal>
            <h2 className="text-2xl font-medium sm:text-3xl">
              Independent. Technology-Driven. Built for the Future.
            </h2>
            <div className="mt-5 max-w-2xl space-y-4 text-[15px] leading-relaxed text-white/70">
              <p>QuantX is an independent technology platform operating under Swiss law.</p>
              <p>We are not a bank, traditional investment fund, or conventional trading platform.</p>
              <p>
                We combine advanced automation, human oversight, and carefully selected
                infrastructure partners to deliver a modern digital asset wealth management
                experience.
              </p>
              <p className="text-white/50">
                Licensing, regulatory permissions, and product availability vary by jurisdiction.
              </p>
            </div>
            <div className="mt-8">
              <PillButton to="/legal" variant="white">
                View Regulatory Status
              </PillButton>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

export default AboutPage;
