import Hero from '../components/home/Hero.jsx';
import InfoSection from '../components/home/InfoSection.jsx';
import SecurityMarquee from '../components/home/SecurityMarquee.jsx';
import UseCasesSection from '../components/home/UseCasesSection.jsx';
import FinalCTA from '../components/home/FinalCTA.jsx';

function HomePage() {
  return (
    <div className="flex flex-col bg-app-bg font-sans text-white antialiased">
      <Hero />
      <InfoSection />
      <SecurityMarquee />
      <UseCasesSection />
      <FinalCTA />
    </div>
  );
}

export default HomePage;
