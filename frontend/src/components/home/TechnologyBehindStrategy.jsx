import { motion } from 'motion/react';

function TechnologyBehindStrategy() {
  return (
    <section className="border-t border-ink/[0.08] bg-paper px-6 py-20 sm:py-28 lg:px-10">
      <div className="mx-auto max-w-3xl text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="font-display text-3xl text-ink sm:text-4xl"
        >
          Technology That Works Behind the Scenes
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mx-auto mt-6 max-w-xl text-[15px] leading-relaxed text-ink/70"
        >
          QuantX combines advanced AI and machine learning with secure infrastructure, portfolio
          analytics, and institutional-grade integrations. The experience is designed to remain
          simple for users while sophisticated technology works behind the scenes.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-8 font-display text-xl text-ink"
        >
          Simple on the surface. <span className="text-gold">Intelligent underneath.</span>
        </motion.p>
      </div>
    </section>
  );
}

export default TechnologyBehindStrategy;
