import Header from '@/components/Header';
import Hero from '@/components/Hero';
import TrustSection from '@/components/TrustSection';
import Services from '@/components/Services';
import ConversionSection from '@/components/ConversionSection';
import FaqSection from '@/components/FaqSection';
import MapSection from '@/components/MapSection';
import Footer from '@/components/Footer';

export default function CampaignLanding() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <TrustSection />
        <Services />
        <ConversionSection />
        <FaqSection />
        <MapSection />
      </main>
      <Footer />
    </div>
  );
}
