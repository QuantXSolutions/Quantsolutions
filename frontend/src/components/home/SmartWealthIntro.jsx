import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

function SmartWealthIntro() {
  return (
    <section className="bg-paper px-6 py-20 sm:py-28 lg:px-10">
      <div className="mx-auto max-w-3xl">
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="font-mono text-[12px] uppercase tracking-[0.15em] text-gold"
        >
          Professional Investment Intelligence, Made Accessible
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="mt-3 font-display text-3xl text-ink sm:text-4xl"
        >
          A Smarter Approach to Digital Wealth
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-6 space-y-4 text-[15px] leading-relaxed text-ink/70"
        >
          <p>
            Digital assets have created new opportunities for wealth creation, but navigating the
            market can be complex.
          </p>
          <p>
            QuantX combines AI-powered technology, portfolio intelligence, and rules-based risk
            management to help make digital asset investing more accessible and manageable.
          </p>
          <p>
            Our platform is designed to bring sophisticated portfolio management capabilities to a
            wider range of investors through a simple and intuitive experience.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-8"
        >
          <Link
            to="/about"
            className="inline-flex items-center gap-2 border-b border-ink/25 pb-1 text-sm font-medium text-ink transition-colors hover:border-gold hover:text-gold"
          >
            Discover QuantX
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

export default SmartWealthIntro;
