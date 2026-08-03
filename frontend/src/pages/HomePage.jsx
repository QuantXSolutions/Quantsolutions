import Hero from '../components/home/Hero.jsx';
import UncertaintyToConfidence from '../components/home/UncertaintyToConfidence.jsx';
import HowItWorks from '../components/home/HowItWorks.jsx';
import WhyTrustUs from '../components/home/WhyTrustUs.jsx';
import TechnologyBehindStrategy from '../components/home/TechnologyBehindStrategy.jsx';
import QuantAIBriefing from '../components/home/QuantAIBriefing.jsx';
import LongTermThinking from '../components/home/LongTermThinking.jsx';
import FinalCTA from '../components/home/FinalCTA.jsx';

function HomePage() {
  return (
    <div className="bg-bg-base font-sans text-zinc-900 antialiased">
      <Hero />
      <UncertaintyToConfidence />
      <HowItWorks />
      <WhyTrustUs />
      <TechnologyBehindStrategy />
      <QuantAIBriefing />
      <LongTermThinking />
      <FinalCTA />
    </div>
  );
}

export default HomePage;
