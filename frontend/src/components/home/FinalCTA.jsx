import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

function FinalCTA() {
  return (
    <section className="bg-ink px-6 py-24 text-paper sm:py-32 lg:px-10">
      <div className="mx-auto max-w-2xl text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="font-display text-3xl sm:text-4xl"
        >
          The Future of Digital Wealth Is Intelligent
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mx-auto mt-6 max-w-lg text-[15px] leading-relaxed text-paper/70"
        >
          Digital assets are changing the way people think about investing and wealth creation.
          QuantX is building the technology to help more people navigate this evolving financial
          landscape with greater clarity, structure, and confidence.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-8 font-display text-xl"
        >
          The future of wealth management is digital.
          <br />
          The intelligence behind it is <span className="text-gold">QuantX</span>.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-10"
        >
          <Link
            to="/register"
            className="inline-flex items-center rounded-sm bg-gold px-7 py-3.5 text-sm font-medium text-ink transition-opacity hover:opacity-90"
          >
            Get Started
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

export default FinalCTA;
