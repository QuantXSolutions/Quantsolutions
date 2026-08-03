import { motion } from 'motion/react';

function LongTermThinking() {
  return (
    <section className="bg-white px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-3xl text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="font-display text-3xl text-[#1a1a1a] sm:text-4xl"
        >
          Building Wealth Is A Marathon, Not A Sprint
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mx-auto mt-6 max-w-xl space-y-1.5 text-[15px] text-[#8e8e8e]"
        >
          <p>Markets will rise.</p>
          <p>Markets will fall.</p>
          <p>Economic conditions will change.</p>
          <p>Headlines will come and go.</p>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mx-auto mt-6 max-w-xl text-[15px] leading-relaxed text-[#1a1a1a]/80"
        >
          The investors who succeed over the long term are often those who remain disciplined
          through all of it. QuantSolutions is built around that principle — not chasing
          short-term excitement, not reacting to every market move, but maintaining a structured
          approach designed to help investors pursue sustainable long-term growth.
        </motion.p>
      </div>
    </section>
  );
}

export default LongTermThinking;
