import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

function FinalCTA() {
  return (
    <section className="bg-bg-base px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-3xl text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="font-display text-3xl text-[#1a1a1a] sm:text-4xl"
        >
          Put Your Capital To Work With Greater Confidence
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mx-auto mt-6 max-w-xl space-y-1.5 text-[15px] text-[#1a1a1a]/70"
        >
          <p>You do not need to predict every market movement.</p>
          <p>You do not need to monitor financial news every hour.</p>
          <p>
            You simply need a disciplined investment process built around intelligent
            decision-making and long-term thinking.
          </p>
        </motion.div>

        {/*
          Note: the source copy for this closing line cut off mid-sentence
          ("...a more structured approach to i"). Completed naturally below —
          flag if you'd rather supply the exact original wording.
        */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mx-auto mt-6 max-w-xl text-[15px] leading-relaxed text-[#1a1a1a]/80"
        >
          Whether you are building wealth, planning for retirement, or looking for a more
          structured approach to investing, QuantSolutions is built to help you move forward with
          confidence.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10 flex flex-wrap justify-center gap-3"
        >
          <Link
            to="/register"
            className="inline-flex items-center gap-2 rounded-full bg-[#1a1a1a] px-6 py-3 text-sm text-white transition-opacity hover:opacity-85"
          >
            Start Investing
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Link>
          <Link
            to="/investment-solutions"
            className="inline-flex items-center rounded-full border border-[#1a1a1a]/15 bg-white px-6 py-3 text-sm text-[#1a1a1a] transition-colors hover:bg-[#1a1a1a]/5"
          >
            Explore The Platform
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

export default FinalCTA;
