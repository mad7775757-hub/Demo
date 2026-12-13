import {Phone, Star} from 'lucide-react';
import {HERO_IMAGE, SITE_CONFIG} from '../config/siteConfig';

interface HeroSectionProps {
  onBookClick: () => void;
  onExploreServicesClick: () => void;
}

const TRUST_INDICATORS = [
  {
    title: 'Residential & Commercial',
    detail: 'Service options for independent homes, societies, offices, and shops.',
  },
  {
    title: 'Professional Cleaning Process',
    detail: 'Structured inspection, preparation, surface cleaning, and final check.',
  },
  {
    title: 'Convenient Scheduling',
    detail: 'Serving Lucknow properties (Open · Closes 5:30 AM Mon).',
  },
];

export function HeroSection({
  onBookClick,
  onExploreServicesClick,
}: HeroSectionProps) {
  return (
    <section id="home" className="bg-white border-b border-slate-200/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Core Proposition */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-medium text-[#16A6B6] mb-3">
              <span>{SITE_CONFIG.businessName}</span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span>Located in {SITE_CONFIG.city}</span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span className="inline-flex items-center gap-1 text-[#12304A] font-semibold">
                <span>{SITE_CONFIG.ratingValue}</span>
                <Star
                  className="w-3.5 h-3.5 fill-[#16A6B6] text-[#16A6B6]"
                  aria-hidden="true"
                />
                <span className="text-[#263746]/80 font-medium">
                  ({SITE_CONFIG.reviewCount} reviews)
                </span>
              </span>
            </div>

            <h1 className="text-[clamp(2.125rem,3.8vw,3.35rem)] font-bold leading-[1.12] tracking-tight text-[#12304A] [text-wrap:balance] mb-5">
              Your Water Deserves a Cleaner Tank.
            </h1>

            <p className="text-base sm:text-lg leading-relaxed text-[#263746] max-w-xl mb-8">
              Professional water tank cleaning services for homes, apartments and
              commercial properties. Reliable service, careful cleaning and a
              cleaner water storage environment.
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3.5">
              <button
                type="button"
                onClick={onBookClick}
                className="inline-flex items-center justify-center min-h-[44px] px-6 py-3 text-sm font-semibold text-white bg-[#12304A] hover:bg-[#193F61] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A6B6] focus-visible:ring-offset-2"
              >
                Book a Cleaning
              </button>

              <button
                type="button"
                onClick={onExploreServicesClick}
                className="inline-flex items-center justify-center min-h-[44px] px-6 py-3 text-sm font-semibold text-[#12304A] bg-white border border-slate-300 hover:border-[#12304A] hover:bg-[#F6F9FB] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A6B6] focus-visible:ring-offset-2"
              >
                Explore Our Services
              </button>

              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-3 text-sm font-semibold text-[#12304A] bg-[#F6F9FB] border border-slate-200 hover:border-[#16A6B6] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A6B6] focus-visible:ring-offset-2"
              >
                <Phone className="w-4 h-4 text-[#16A6B6] shrink-0" aria-hidden="true" />
                <span>Call {SITE_CONFIG.phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Right Column: Authentic Documentary Photography */}
          <div className="lg:col-span-6">
            <div className="h-full min-h-[260px] sm:min-h-[340px] lg:min-h-[400px] rounded-xl overflow-hidden border border-slate-200 bg-[#F6F9FB]">
              <img
                src={HERO_IMAGE.src}
                alt={HERO_IMAGE.alt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>

        {/* Compact Trust Indicators Strip */}
        <div className="mt-10 sm:mt-14 pt-8 border-t border-slate-200">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {TRUST_INDICATORS.map((item) => (
              <div key={item.title} className="flex flex-col gap-1">
                <h2 className="text-sm font-semibold text-[#12304A]">
                  {item.title}
                </h2>
                <p className="text-sm leading-relaxed text-[#263746]/85">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
