import { motion } from 'motion/react';

const challenges = [
  'Should I invest now or wait?',
  'Am I taking too much risk?',
  'Am I missing opportunities?',
  'How do I know if my portfolio is properly diversified?',
  'What happens if markets become volatile?'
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

function UncertaintyToConfidence() {
  return (
    <section className="bg-bg-base px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-4xl">
        <Reveal>
          <h2 className="font-display text-3xl text-[#1a1a1a] sm:text-4xl">
            A Better Way To Make Investment Decisions
          </h2>
        </Reveal>

        <Reveal delay={0.05} className="mt-6 space-y-2 text-[15px] leading-relaxed text-[#1a1a1a]/80">
          <p>Most investors begin in the same place.</p>
          <p>They have capital they want to grow.</p>
          <p>They understand the importance of investing.</p>
          <p>They know they should have a plan.</p>
          <p>They just do not know where to start.</p>
        </Reveal>

        <Reveal delay={0.1} className="mt-12">
          <h3 className="text-sm font-medium uppercase tracking-wide text-[#8e8e8e]">
            The Challenge
          </h3>
          <ul className="mt-4 space-y-2">
            {challenges.map((q) => (
              <li key={q} className="rounded-xl bg-white/60 px-4 py-3 text-[14px] italic text-[#1a1a1a]/70">
                {q}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.15} className="mt-12">
          <h3 className="text-sm font-medium uppercase tracking-wide text-[#8e8e8e]">
            The QuantSolutions Approach
          </h3>
          <p className="mt-4 text-[15px] leading-relaxed text-[#1a1a1a]/80">
            Instead of reacting to headlines and market opinions, QuantSolutions follows a
            structured investment process designed to bring clarity to every decision. Our
            platform evaluates market conditions, analyzes risk factors, and continuously
            monitors opportunities so portfolios can remain aligned with long-term objectives.
          </p>
          <p className="mt-4 text-[15px] font-medium text-[#1a1a1a]">
            Because confidence is not built from predictions. It is built from preparation.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

export default UncertaintyToConfidence;
