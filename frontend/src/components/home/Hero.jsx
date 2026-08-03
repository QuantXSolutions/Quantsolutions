import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

function SignalLine() {
  // The page's signature element: a restrained sparkline standing in for
  // "market intelligence" — drawn once on load, never repeated as decoration.
  const path = 'M0 140 L60 120 L110 150 L170 70 L230 110 L290 40 L350 85 L410 20';

  return (
    <svg viewBox="0 0 410 170" className="h-full w-full" preserveAspectRatio="none" fill="none">
      <line x1="0" y1="0" x2="0" y2="170" stroke="#12141B" strokeOpacity="0.08" />
      <line x1="0" y1="42.5" x2="410" y2="42.5" stroke="#12141B" strokeOpacity="0.06" />
      <line x1="0" y1="85" x2="410" y2="85" stroke="#12141B" strokeOpacity="0.06" />
      <line x1="0" y1="127.5" x2="410" y2="127.5" stroke="#12141B" strokeOpacity="0.06" />
      <motion.path
        d={path}
        stroke="#F2B705"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.6, ease: 'easeOut', delay: 0.3 }}
      />
    </svg>
  );
}

function Hero() {
  return (
    <section className="border-b border-ink/[0.08] bg-paper">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-6 py-20 sm:py-28 lg:grid-cols-12 lg:gap-8 lg:px-10">
        <div className="lg:col-span-7">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-mono text-[12px] uppercase tracking-[0.15em] text-gold"
          >
            QuantX / Digital Wealth
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="mt-4 font-display text-4xl leading-[1.1] text-ink sm:text-5xl md:text-6xl"
          >
            The Intelligence Behind Your Digital Wealth
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="mt-6 max-w-xl text-[16px] leading-relaxed text-ink/70"
          >
            QuantX combines artificial intelligence, institutional-grade infrastructure, and
            disciplined risk management to make digital asset investing simpler, smarter, and
            more accessible.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.22 }}
            className="mt-4 max-w-xl text-[15px] font-medium text-ink"
          >
            AI-powered portfolios. Rules-based risk management. Built for the future of wealth.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-9 flex flex-wrap gap-3"
          >
            <Link
              to="/register"
              className="inline-flex items-center rounded-sm bg-ink px-6 py-3 text-sm font-medium text-paper transition-opacity hover:opacity-85"
            >
              Get Started
            </Link>
            <Link
              to="/investment-solutions"
              className="inline-flex items-center rounded-sm border border-ink/15 px-6 py-3 text-sm font-medium text-ink transition-colors hover:bg-ink/5"
            >
              Explore QuantX
            </Link>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-8 max-w-lg text-[12px] leading-relaxed text-slate"
          >
            Investing in digital assets involves risk, including the potential loss of capital.
            Product availability varies by jurisdiction.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="h-56 rounded-sm border border-ink/[0.08] bg-paper-raised p-6 sm:h-72 lg:col-span-5 lg:h-80"
        >
          <SignalLine />
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
