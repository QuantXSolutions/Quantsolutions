import Hero from '../components/home/Hero.jsx';
import SmartWealthIntro from '../components/home/SmartWealthIntro.jsx';
import ProfessionalIntelligence from '../components/home/ProfessionalIntelligence.jsx';
import AudienceSection from '../components/home/AudienceSection.jsx';
import TechnologyBehindStrategy from '../components/home/TechnologyBehindStrategy.jsx';
import RiskSection from '../components/home/RiskSection.jsx';
import FinalCTA from '../components/home/FinalCTA.jsx';

function HomePage() {
  return (
    <div className="bg-paper font-sans text-ink antialiased">
      <Hero />
      <SmartWealthIntro />
      <ProfessionalIntelligence />
      <AudienceSection />
      <TechnologyBehindStrategy />
      <RiskSection />
      <FinalCTA />
    </div>
  );
}

export default HomePage;
