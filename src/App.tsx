import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MarketplaceTrust from './components/MarketplaceTrust';
import PublisherMarquee from './components/PublisherMarquee';
import FounderProfile from './components/FounderProfile';
import TeamDesk from './components/TeamDesk';
import VerifiedMarketplaces from './components/VerifiedMarketplaces';
import Services from './components/Services';
import PlacementsTable from './components/PlacementsTable';
import ProcessAndWhy from './components/ProcessAndWhy';
import TestimonialsAndFaq from './components/TestimonialsAndFaq';
import BlogSection from './components/BlogSection';
import ContactFooter from './components/ContactFooter';
import ContactModal from './components/ContactModal';
import MobileBottomBar from './components/MobileBottomBar';

export default function App() {
  const [contactOpen, setContactOpen] = useState(false);
  const [prefillNote, setPrefillNote] = useState<string | undefined>(undefined);

  const scrollToSection = (selector: string) => {
    const target = document.querySelector(selector);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const openContactModal = () => {
    setContactOpen(true);
  };

  const handleSelectService = (serviceTitle: string) => {
    setPrefillNote(`Interested in ${serviceTitle}. Please share relevant site options and pricing.`);
    setContactOpen(true);
  };

  const handleRequestLiveInventory = () => {
    setPrefillNote(
      'Please share the full live publisher inventory sheet with current DA/DR, organic traffic, and agency pricing.'
    );
    setContactOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#09090B] pb-[calc(5.5rem+env(safe-area-inset-bottom))] text-[#F4F4F5] md:pb-0">
        <Navbar />
        <main>
          <Hero
            onExplorePlacements={() => scrollToSection('#websites-list')}
            onGetQuote={() => scrollToSection('#contact')}
          />
          <MarketplaceTrust />
          <PublisherMarquee />
          <FounderProfile />
          <TeamDesk />
          <VerifiedMarketplaces />
          <Services onSelectService={handleSelectService} />
          <PlacementsTable onRequestLiveInventory={handleRequestLiveInventory} />
          <ProcessAndWhy />
          <TestimonialsAndFaq />
          <BlogSection />
          <ContactFooter onOpenContact={openContactModal} />
        </main>
        <MobileBottomBar onOpenMarketplaces={() => scrollToSection('#marketplaces')} />
        <ContactModal
          isOpen={contactOpen}
          onClose={() => setContactOpen(false)}
          prefillNote={prefillNote}
        />
      </div>
    </MotionConfig>
  );
}
