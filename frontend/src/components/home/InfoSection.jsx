import PillButton from '../ui/PillButton.jsx';

const IMAGE_URL =
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260423_164207_f243351d-ed59-48ec-83a0-a5e996bdbe3c.png&w=1280&q=85';

function InfoSection() {
  return (
    <section className="bg-app-bg px-6 py-24">
      <div className="mx-auto max-w-[88rem]">
        <div className="mb-16 grid grid-cols-1 items-start gap-12 md:grid-cols-2">
          <div>
            <h2
              className="mb-8 text-4xl font-medium leading-tight text-white md:text-5xl"
              style={{ letterSpacing: '-0.03em' }}
            >
              Meet QuantX.
            </h2>
            <PillButton to="/about">Discover it</PillButton>
          </div>
          <p className="text-2xl leading-relaxed text-white/65 md:text-3xl">
            QuantX is an AI-powered portfolio platform that helps your digital assets grow with
            discipline, while staying aligned to your risk parameters.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div
            className="relative col-span-1 flex min-h-80 flex-col justify-between overflow-hidden rounded-2xl p-7 sm:col-span-2"
            style={{ backgroundImage: `url(${IMAGE_URL})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/40" />
            <h3
              className="relative z-10 text-2xl font-medium leading-snug text-white"
              style={{ letterSpacing: '-0.02em' }}
            >
              Portfolios that adapt
            </h3>
            <p className="relative z-10 max-w-xs text-base text-white/80">
              Gain steady, disciplined growth as your portfolio is routed through AI-guided,
              rules-based strategies.
            </p>
          </div>

          <div className="flex min-h-80 flex-col justify-between rounded-2xl bg-navy p-7">
            <h3 className="whitespace-pre-line text-2xl font-medium text-white">
              Always compliant,{'\n'}always transparent.
            </h3>
            <p className="text-base text-white/60">
              Rules-based risk controls and transparent decision records, so you always understand
              your positioning.
            </p>
          </div>

          <div className="flex min-h-80 flex-col justify-between rounded-2xl bg-navy p-7">
            <h3 className="whitespace-pre-line text-2xl font-medium text-white">
              Fully{'\n'}automated
            </h3>
            <p className="text-base text-white/60">
              Skip tuning positions yourself. QuantX runs continuous monitoring in the background
              for you.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default InfoSection;
