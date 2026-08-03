import { lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';

const Spline = lazy(() => import('@splinetool/react-spline'));

function Hero() {
  return (
    <section className="relative flex min-h-[calc(100vh-73px)] items-end overflow-hidden bg-brand-black">
      <div className="absolute inset-0">
        <Suspense fallback={<div className="absolute inset-0 bg-brand-black" />}>
          <Spline
            scene="https://prod.spline.design/Slk6b8kz3LRlKiyk/scene.splinecode"
            className="h-full w-full"
          />
        </Suspense>
      </div>

      <div className="absolute inset-0 z-[1] bg-black/30 pointer-events-none" />

      <div className="relative z-10 w-full max-w-[90%] px-6 pb-10 pt-32 pointer-events-none sm:max-w-md md:px-10 md:pb-10 lg:max-w-2xl">
        <h1
          className="mb-2 animate-fade-up text-[clamp(3rem,8vw,6rem)] font-extrabold uppercase leading-[1.05] tracking-[-0.05em] text-white opacity-0 md:mb-4"
          style={{ animationDelay: '0.2s' }}
        >
          QUANT<span className="text-brand-yellow">X</span>
        </h1>

        <p
          className="mb-3 animate-fade-up text-[clamp(1.125rem,2.5vw,1.875rem)] font-light text-white/80 opacity-0 md:mb-6"
          style={{ animationDelay: '0.4s' }}
        >
          AI-powered portfolios. Rules-based risk management.
        </p>

        <p
          className="mb-4 animate-fade-up text-[clamp(0.875rem,1.5vw,1.25rem)] font-light text-white/55 opacity-0 md:mb-8"
          style={{ animationDelay: '0.55s' }}
        >
          QuantX combines artificial intelligence, institutional-grade infrastructure, and
          disciplined risk management to make digital asset investing simpler, smarter, and more
          accessible.
        </p>

        <div
          className="mb-0 flex animate-fade-up flex-wrap gap-3 font-bold opacity-0"
          style={{ animationDelay: '0.7s' }}
        >
          <Link
            to="/register"
            className="pointer-events-auto cursor-pointer rounded-sm bg-brand-yellow px-6 py-3 text-sm text-brand-black transition-all hover:brightness-110 active:scale-[0.97] md:px-8 md:py-4"
          >
            Get Started
          </Link>
          <Link
            to="/investment-solutions"
            className="pointer-events-auto cursor-pointer rounded-sm bg-white px-6 py-3 text-sm text-brand-black transition-all hover:brightness-90 active:scale-[0.97] md:px-8 md:py-4"
          >
            Explore QuantX
          </Link>
        </div>

        <p
          className="mt-4 animate-fade-up text-xs font-light text-white/40 opacity-0 md:mt-6"
          style={{ animationDelay: '0.85s' }}
        >
          Investing in digital assets involves risk, including the potential loss of capital.
          Product availability varies by jurisdiction.
        </p>
      </div>
    </section>
  );
}

export default Hero;
