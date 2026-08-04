import { Fingerprint, Sparkles } from 'lucide-react';
import PillButton from '../ui/PillButton.jsx';
import Marquee from '../ui/Marquee.jsx';

const capabilities = [
  'AI Portfolio Intelligence',
  'Rules-Based Risk Management',
  'Real-Time Market Data',
  'Continuous Monitoring',
  'Institutional-Grade Security',
  'Human Oversight'
];

function Hero() {
  return (
    <section className="relative flex min-h-[calc(100vh-73px)] flex-col items-center justify-center overflow-hidden bg-app-bg px-6 py-24 text-center">
      <div
        className="pointer-events-none absolute left-1/2 top-1/3 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-20"
        style={{ background: 'radial-gradient(circle, #F2B705 0%, transparent 70%)' }}
      />

      <h1
        className="relative max-w-4xl text-4xl font-medium leading-[1.15] text-white/40 sm:text-6xl md:text-7xl"
        style={{ letterSpacing: '-0.03em' }}
      >
        The intelligence
        <br />
        behind your wealth
        <br />
        <span className="inline-flex items-center gap-3 align-middle text-white sm:gap-4">
          is
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-gold/40 bg-gold/10 sm:h-14 sm:w-14">
            <Fingerprint className="h-6 w-6 text-gold sm:h-7 sm:w-7" />
          </span>
          discipline
          <span className="text-white/40">+</span>
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-gold/40 bg-gold/10 sm:h-14 sm:w-14">
            <Sparkles className="h-6 w-6 text-gold sm:h-7 sm:w-7" />
          </span>
          AI
        </span>
      </h1>

      <p className="relative mt-10 max-w-lg text-base leading-relaxed text-white/55 sm:text-lg">
        We help you grow your digital wealth, monitor your risk, and stay disciplined with
        AI-guided, rules-based portfolio management.
      </p>

      <div
        className="relative mt-10 rounded-full"
        style={{ boxShadow: '0 0 40px 0 rgba(242, 183, 5, 0.25)' }}
      >
        <PillButton to="/register" arrow={false} className="px-9 py-3.5 text-base">
          Get Started
        </PillButton>
      </div>

      <div className="relative mt-20 w-full max-w-md">
        <Marquee items={capabilities} duration={24} />
      </div>
    </section>
  );
}

export default Hero;
