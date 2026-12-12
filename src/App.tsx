import {useState} from 'react';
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
