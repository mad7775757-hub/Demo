import {useEffect, useState} from 'react';
import {Header} from './components/Header';
import {HeroSection} from './components/HeroSection';
import {ServicesSection} from './components/ServicesSection';
import {WhyChooseSection} from './components/WhyChooseSection';
import {ProcessSection} from './components/ProcessSection';
import {GallerySection} from './components/GallerySection';
import {FaqSection} from './components/FaqSection';
import {ContactSection} from './components/ContactSection';
import {Footer} from './components/Footer';
import {SERVICES} from './config/siteConfig';

export default function App() {
  const [preselectedService, setPreselectedService] = useState<string>(
    SERVICES[0].title,
  );
  const [quotaExceeded, setQuotaExceeded] = useState(false);

  useEffect(() => {
    const handleQuotaExceeded = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () =>
      window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
  }, []);

  const scrollToElement = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({behavior: 'smooth'});
    }
  };

  const handleSelectServiceForBooking = (serviceTitle: string) => {
    setPreselectedService(serviceTitle);
    scrollToElement('contact');
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#263746]">
      {quotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Header onBookClick={() => scrollToElement('contact')} />

      <main className="flex-1">
        <HeroSection
          onBookClick={() => scrollToElement('contact')}
          onExploreServicesClick={() => scrollToElement('services')}
        />

        <ServicesSection
          onSelectServiceForBooking={handleSelectServiceForBooking}
        />

        <WhyChooseSection onQuoteClick={() => scrollToElement('contact')} />

        <ProcessSection />

        <GallerySection />

        <FaqSection />

        <ContactSection preselectedService={preselectedService} />
      </main>

      <Footer onSelectService={handleSelectServiceForBooking} />
    </div>
  );
}
