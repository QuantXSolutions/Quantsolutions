import PillButton from '../ui/PillButton.jsx';
import Marquee from '../ui/Marquee.jsx';

const HERO_VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260423_161253_c72b1869-400f-45ed-ac0c-52f68c2ed5bd.mp4';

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
    <div className="flex h-[calc(100vh-73px)] flex-col overflow-hidden px-6 pb-6 pt-6">
      <div
        className="relative w-full flex-1 overflow-hidden rounded-2xl"
        style={{ minHeight: 0 }}
      >
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 h-full w-full object-cover"
          src={HERO_VIDEO_URL}
        />

        <div className="relative z-10 flex h-full flex-col items-start justify-start p-8 pt-16 md:p-12 md:pt-20">
          <h1
            className="mb-4 max-w-xl text-5xl font-medium leading-tight text-black md:text-6xl"
            style={{ letterSpacing: '-0.04em' }}
          >
            Intelligent Wealth
            <br />
            Works
          </h1>
          <p
            className="mb-8 max-w-md text-base leading-relaxed text-black/70 md:text-lg"
          >
            An AI-powered investment platform built for disciplined portfolio growth and
            effortless access to digital markets.
          </p>
          <PillButton to="/register" size="lg">
            Get Started
          </PillButton>

          <div className="mt-16 w-full max-w-md md:mt-20">
            <Marquee items={capabilities} duration={24} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;
