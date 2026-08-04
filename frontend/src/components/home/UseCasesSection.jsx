import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const USE_CASE_VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260423_183428_ab5e672a-f608-4dcb-b319-f3e040f02e2d.mp4';

function UseCasesSection() {
  return (
    <section className="bg-app-bg px-6 py-24">
      <div className="mx-auto grid max-w-[88rem] grid-cols-1 items-start gap-8 md:grid-cols-2">
        <div className="md:pr-12 md:pt-2">
          <p className="mb-2 text-sm text-black/60">QuantX in Practice</p>
          <h2
            className="mb-6 text-5xl font-medium leading-none text-black md:text-6xl"
            style={{ letterSpacing: '-0.04em' }}
          >
            Use Modes
          </h2>
          <p className="max-w-sm text-base leading-relaxed text-black/60">
            QuantX supports a range of modes for individuals, advisors, and institutions seeking
            disciplined, technology-driven digital asset portfolio management.
          </p>
        </div>

        <div className="relative min-h-[560px] overflow-hidden rounded-3xl md:min-h-[720px]">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 h-full w-full object-cover"
            src={USE_CASE_VIDEO_URL}
          />
          <div className="absolute inset-0 bg-black/25" />

          <div className="relative z-10 p-10 md:p-12">
            <h3
              className="mb-5 text-4xl font-medium leading-tight text-white md:text-5xl"
              style={{ letterSpacing: '-0.03em' }}
            >
              Wealth Accumulation
            </h3>
            <p className="mb-8 max-w-md text-base text-white/80">
              Build and manage a digital asset portfolio around your short-term and long-term
              objectives. After onboarding, QuantX helps construct a personalized portfolio
              aligned with your selected parameters and keeps you informed as it evolves.
            </p>
            <Link to="/investment-solutions" className="group inline-flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/80 backdrop-blur transition-colors group-hover:bg-white">
                <ArrowRight className="h-4 w-4 text-black" />
              </span>
              <span className="text-sm font-medium text-white">Know more</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default UseCasesSection;
