import { motion } from 'motion/react';

function QuantAIBriefing() {
  return (
    <section className="bg-bg-base px-6 py-20 sm:py-28">
      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-12 md:grid-cols-2 md:items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-display text-3xl text-[#1a1a1a] sm:text-4xl">
            Understand What Is Happening Inside Your Portfolio
          </h2>
          <p className="mt-5 text-[15px] leading-relaxed text-[#1a1a1a]/70">
            Most investors receive performance numbers. Few receive meaningful explanations.
            QuantAI Briefings provide clear, easy-to-understand portfolio updates designed to help
            investors understand recent activity, market developments, and portfolio positioning.
          </p>
          <p className="mt-4 text-[15px] font-medium text-[#1a1a1a]">
            Because informed investors make better long-term decisions.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="rounded-2xl bg-white p-6 shadow-sm"
        >
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-green/30">
              <span className="h-2 w-2 rounded-full bg-[#1a1a1a]" />
            </div>
            <span className="text-[13px] font-medium uppercase tracking-wide text-[#8e8e8e]">
              QuantAI Briefing
            </span>
          </div>
          <p className="mt-4 text-[14px] leading-relaxed text-[#1a1a1a]/80">
            Good morning. Your portfolio delivered positive performance this week, supported
            primarily by stronger gains within technology and infrastructure allocations.
          </p>
          <p className="mt-3 text-[14px] leading-relaxed text-[#1a1a1a]/80">
            During the same period, exposure to higher-volatility positions was reduced as market
            conditions became less favorable.
          </p>
          <p className="mt-3 text-[14px] leading-relaxed text-[#1a1a1a]/80">
            Portfolio diversification remains strong, and overall risk continues to operate within
            targeted parameters.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

export default QuantAIBriefing;
