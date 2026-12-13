import {useEffect, useState} from 'react';
import {ArrowRight, X} from 'lucide-react';
import {SERVICES, type ServiceItem} from '../config/siteConfig';
import {ResilientImage} from './ResilientImage';

interface ServicesSectionProps {
  onSelectServiceForBooking: (serviceTitle: string) => void;
}

export function ServicesSection({
  onSelectServiceForBooking,
}: ServicesSectionProps) {
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveService(null);
      }
    };
    if (activeService) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeService]);

  const handleBookSelected = (serviceTitle: string) => {
    setActiveService(null);
    onSelectServiceForBooking(serviceTitle);
  };

  return (
    <section
      id="services"
      className="bg-[#F6F9FB] py-16 sm:py-20 lg:py-24 border-b border-slate-200/80"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <p className="text-sm font-medium text-[#16A6B6] mb-2">
            Our Services
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#12304A] [text-wrap:balance]">
            Complete Tank Cleaning Solutions
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#263746]">
            Practical cleaning services tailored to residential overhead tanks,
            underground sumps, apartment societies, and commercial properties in
            Varanasi.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {SERVICES.map((service, index) => (
            <article
              key={service.id}
              className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col transition-shadow duration-150 hover:shadow-md"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100 border-b border-slate-200/80">
                <ResilientImage
                  src={service.image}
                  alt={service.imageAlt}
                  fallbackTitle={service.title}
                  className="w-full h-full object-cover object-center"
                />
              </div>

              <div className="p-6 flex flex-col flex-1">
                <span className="text-xs font-semibold text-[#16A6B6] tabular-nums mb-1.5">
                  0{index + 1}
                </span>
                <h3 className="text-xl font-bold text-[#12304A] mb-2">
                  {service.title}
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-[#263746] mb-5 flex-1">
                  {service.description}
                </p>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => setActiveService(service)}
                    className="inline-flex items-center gap-1.5 min-h-[40px] text-sm font-semibold text-[#12304A] hover:text-[#16A6B6] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A6B6] rounded"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleBookSelected(service.title)}
                    className="inline-flex items-center justify-center min-h-[40px] px-4 py-2 text-xs font-semibold text-[#12304A] bg-[#F6F9FB] hover:bg-[#12304A] hover:text-white border border-slate-200 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A6B6]"
                  >
                    Enquire
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Service Details Modal */}
      {activeService && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#12304A]/55 backdrop-blur-[2px]"
          onClick={() => setActiveService(null)}
        >
          <div
            className="bg-white border border-slate-200 rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 p-6 border-b border-slate-200">
              <div>
                <p className="text-xs font-semibold text-[#16A6B6] mb-1">
                  Service Overview
                </p>
                <h3
                  id="service-modal-title"
                  className="text-xl sm:text-2xl font-bold text-[#12304A]"
                >
                  {activeService.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveService(null)}
                aria-label="Close service details"
                className="inline-flex items-center justify-center w-10 h-10 text-slate-500 hover:text-[#12304A] hover:bg-[#F6F9FB] rounded-lg transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              <div className="aspect-[16/9] w-full rounded-lg overflow-hidden border border-slate-200 bg-[#F6F9FB]">
                <ResilientImage
                  src={activeService.image}
                  alt={activeService.imageAlt}
                  fallbackTitle={activeService.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <p className="text-base leading-relaxed text-[#263746]">
                {activeService.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2 border-t border-slate-100">
                <div>
                  <h4 className="text-sm font-semibold text-[#12304A] mb-2.5">
                    Tanks Covered
                  </h4>
                  <ul className="space-y-2 text-sm text-[#263746]">
                    {activeService.tankTypes.map((type) => (
                      <li key={type} className="leading-relaxed">
                        · {type}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-[#12304A] mb-2.5">
                    What Is Included
                  </h4>
                  <ul className="space-y-2 text-sm text-[#263746]">
                    {activeService.scope.map((item) => (
                      <li key={item} className="leading-relaxed">
                        · {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs sm:text-sm text-[#263746]/80">
                  {activeService.typicalDuration}
                </p>

                <button
                  type="button"
                  onClick={() => handleBookSelected(activeService.title)}
                  className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 text-sm font-semibold text-white bg-[#12304A] hover:bg-[#193F61] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Book This Service
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
