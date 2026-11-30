import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import PlacementsTable from './components/PlacementsTable';
import ProcessAndWhy from './components/ProcessAndWhy';
import TestimonialsAndFaq from './components/TestimonialsAndFaq';
import ContactFooter from './components/ContactFooter';
import ContactModal from './components/ContactModal';

export default function App() {
  const [contactOpen, setContactOpen] = useState(false);
  const [prefillNiche, setPrefillNiche] = useState<string | undefined>(undefined);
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

  const handleRequestSite = (siteName: string, niche: string) => {
    const matchedCategory =
      niche.includes('Tech')
        ? 'Tech & SaaS'
        : niche.includes('Business')
          ? 'Business & Marketing'
          : niche.includes('Lifestyle')
            ? 'Lifestyle & Home'
            : niche.includes('Entertainment')
              ? 'Entertainment & Media'
              : 'E-Commerce / Other';
    setPrefillNiche(matchedCategory);
    setPrefillNote(
      `Requesting live placement availability and rate for ${siteName} (${niche}).`
    );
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
      <div className="min-h-screen bg-[#09090B] text-[#F4F4F5]">
        <Navbar onOpenContact={openContactModal} />
        <main>
          <Hero
            onExplorePlacements={() => scrollToSection('#placements')}
            onGetQuote={openContactModal}
          />
          <Services onSelectService={handleSelectService} />
          <PlacementsTable
            onRequestSite={handleRequestSite}
            onRequestLiveInventory={handleRequestLiveInventory}
          />
          <ProcessAndWhy />
          <TestimonialsAndFaq />
          <ContactFooter onOpenContact={openContactModal} />
        </main>
        <ContactModal
          isOpen={contactOpen}
          onClose={() => setContactOpen(false)}
          prefillNiche={prefillNiche}
          prefillNote={prefillNote}
        />
      </div>
    </MotionConfig>
  );
}
