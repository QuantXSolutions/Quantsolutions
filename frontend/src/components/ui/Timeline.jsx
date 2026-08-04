import { motion } from 'motion/react';

function Timeline({ steps }) {
  return (
    <div className="relative">
      <div className="absolute bottom-0 left-[19px] top-2 w-px bg-black/10 sm:left-[23px]" />
      <div className="space-y-10">
        {steps.map((step, i) => (
          <motion.div
            key={step.number}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, delay: i * 0.06 }}
            className="relative flex gap-6 pl-0 sm:gap-8"
          >
            <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black/15 bg-app-bg font-mono text-[12px] text-black sm:h-12 sm:w-12">
              {step.number}
            </div>
            <div className="pb-2 pt-1">
              <h3 className="text-lg font-medium text-black sm:text-xl">{step.title}</h3>
              <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-black/65">
                {step.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default Timeline;
