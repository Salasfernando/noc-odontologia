import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import TrustSection from '@/components/TrustSection';
import Differentials from '@/components/Differentials';
import SocialProof from '@/components/SocialProof';
import ConversionSection from '@/components/ConversionSection';
import FaqSection from '@/components/FaqSection';
import BlogHighlights from '@/components/BlogHighlights';
import MapSection from '@/components/MapSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <TrustSection />
        <Services />
        <Differentials />
        <SocialProof />
        <ConversionSection />
        <FaqSection />
        <BlogHighlights />
        <MapSection />
      </main>
      <Footer />
    </div>
  );
}
