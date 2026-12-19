import { ArchitectureSection } from './components/ArchitectureSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PillarsSection } from './components/PillarsSection';
import { ProblemSection } from './components/ProblemSection';
import { SafetySection } from './components/SafetySection';
import { VisionCTA } from './components/VisionCTA';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-brand-navy antialiased selection:bg-brand-mint selection:text-brand-navy">
      <Navbar />
      <main>
        <HeroSection />
        <ProblemSection />
        <PillarsSection />
        <ArchitectureSection />
        <SafetySection />
        <VisionCTA />
      </main>
      <Footer />
    </div>
  );
}
