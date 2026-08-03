import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

const VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260603_132049_036591b8-6e92-4760-b94c-a7ea6eef315c.mp4';

const questions = [
  'Where should I invest?',
  'How much risk should I take?',
  'Am I making the right decisions?',
  'Who can I actually trust?'
];

function Hero() {
  return (
    // -mt cancels the top padding App.jsx adds for the fixed navbar, so the
    // video can bleed to the true top of the page; the nav floats over it.
    <section className="relative -mt-24 flex min-h-[110vh] w-full flex-col items-center justify-start overflow-hidden bg-bg-base sm:min-h-[140vh] md:-mt-32">
      <div className="pointer-events-none absolute left-0 top-[15vh] z-0 h-[95vh] w-full sm:top-[20vh] sm:h-[120vh]">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="h-full w-full object-cover opacity-100"
          src={VIDEO_URL}
        />
        <div className="absolute top-0 left-0 h-24 w-full bg-gradient-to-b from-bg-base to-transparent sm:h-32" />
      </div>

      <div className="relative z-10 grid w-full max-w-7xl grid-cols-12 gap-x-4 px-8 pb-16 pt-32 md:gap-x-8 md:px-16 md:pt-44 lg:px-20">
        <div className="col-span-12 md:col-span-10 md:col-start-2">
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-display text-3xl leading-[1.15] text-[#1a1a1a] sm:text-5xl md:text-6xl"
          >
            You Worked Hard For Your Money.{' '}
            <span className="text-[#8e8e8e]">
              Investing It Shouldn&rsquo;t Feel This Complicated.
            </span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="mt-8 max-w-xl"
          >
            <p className="text-sm text-[#1a1a1a]/80">Every investor faces the same questions.</p>
            <ul className="mt-3 space-y-1.5">
              {questions.map((q) => (
                <li key={q} className="text-sm italic text-[#8e8e8e]">
                  {q}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-[#1a1a1a]/80">
              QuantSolutions was built to help answer those questions with clarity, discipline,
              and intelligent portfolio management.
            </p>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="mt-6 max-w-lg text-[13px] leading-relaxed text-[#8e8e8e]"
          >
            The problem is not a lack of information — investors have more of it than ever
            before. The problem is knowing what matters, what doesn&rsquo;t, and how to make
            confident decisions in a world filled with noise. QuantSolutions combines advanced
            portfolio intelligence, continuous market analysis, and disciplined risk management to
            help investors pursue long-term growth without relying on guesswork or emotion.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="mt-8 flex flex-wrap gap-3"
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
              className="inline-flex items-center rounded-full border border-[#1a1a1a]/15 bg-white/60 px-6 py-3 text-sm text-[#1a1a1a] backdrop-blur-sm transition-colors hover:bg-white"
            >
              Explore The Platform
            </Link>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-6 left-6 z-10 text-[11px] text-[#1a1a1a]/50 sm:bottom-10 sm:left-10">
        2024
      </div>
      <div className="absolute bottom-6 right-6 z-10 text-[11px] text-[#1a1a1a]/50 sm:bottom-10 sm:right-10">
        wealth management platform
      </div>
    </section>
  );
}

export default Hero;
