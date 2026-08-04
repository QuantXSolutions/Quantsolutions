import PillButton from '../ui/PillButton.jsx';

function FinalCTA() {
  return (
    <section className="border-t border-white/10 bg-black px-6 py-24 text-white md:py-32">
      <div className="mx-auto max-w-2xl text-center">
        <h2
          className="text-4xl font-medium leading-tight md:text-5xl"
          style={{ letterSpacing: '-0.03em' }}
        >
          The Future of Digital Wealth Is Intelligent
        </h2>
        <p className="mx-auto mt-6 max-w-lg text-base leading-relaxed text-white/60">
          QuantX is building the technology to help more people navigate digital assets with
          greater clarity, structure, and confidence.
        </p>
        <div className="mt-10 flex justify-center">
          <PillButton to="/register" variant="white">
            Get Started
          </PillButton>
        </div>
      </div>
    </section>
  );
}

export default FinalCTA;
