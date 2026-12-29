import { useState } from 'react';
import type { PromotionPackage } from '@/lib/creator-data';
import { AppProviders } from '@/components/AppProviders';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import MarqueeDivider from '@/components/MarqueeDivider';
import AboutSection from '@/components/AboutSection';
import SocialPresenceSection from '@/components/SocialPresenceSection';
import FeaturedContentSection from '@/components/FeaturedContentSection';
import SponsoredTikTokSection from '@/components/SponsoredTikTokSection';
import PromotionPackagesSection from '@/components/PromotionPackagesSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

function PortfolioShell() {
  const [selectedPromotionType, setSelectedPromotionType] = useState('');

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleBookPackage = (pkg: PromotionPackage) => {
    setSelectedPromotionType(pkg.promotionTypeValue);
    scrollToContact();
  };

  return (
    <div className="min-h-screen bg-canvas text-ink transition-colors">
      <Navbar onWorkClick={scrollToContact} />
      <main>
        <HeroSection onWorkClick={scrollToContact} />
        <MarqueeDivider />
        <AboutSection />
        <SocialPresenceSection />
        <FeaturedContentSection />
        <SponsoredTikTokSection onBookClick={scrollToContact} />
        <PromotionPackagesSection onBookPackage={handleBookPackage} />
        <ContactSection
          selectedPromotionType={selectedPromotionType}
          onPromotionTypeChange={setSelectedPromotionType}
        />
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <AppProviders>
      <PortfolioShell />
    </AppProviders>
  );
}
