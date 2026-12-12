import {HERO_IMAGE, WHY_CHOOSE_POINTS} from '../config/siteConfig';
import {ResilientImage} from './ResilientImage';

interface WhyChooseSectionProps {
  onQuoteClick: () => void;
}

export function WhyChooseSection({onQuoteClick}: WhyChooseSectionProps) {
  return (
    <section id="about" className="bg-white py-16 sm:py-20 lg:py-24 border-b border-slate-200/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left Column: Core Service Standards */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-sm font-medium text-[#16A6B6] mb-2">
              Why Choose AquaCare
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#12304A] [text-wrap:balance] mb-4">
              Careful Cleaning. Cleaner Storage.
            </h2>
            <p className="text-base leading-relaxed text-[#263746] mb-8">
              Water storage tanks accumulate fine silt, mineral residue, and
              surface deposits over time. Our approach focuses on orderly,
              dependable work tailored to the tank on your property.
            </p>

            <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
              {WHY_CHOOSE_POINTS.map((point) => (
                <div key={point.number} className="py-4 sm:py-5 flex gap-4">
                  <span className="text-sm font-semibold text-[#16A6B6] tabular-nums shrink-0 pt-0.5">
                    {point.number}.
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-[#12304A] mb-1">
                      {point.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#263746]">
                      {point.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={onQuoteClick}
                className="inline-flex items-center justify-center min-h-[44px] px-6 py-3 text-sm font-semibold text-white bg-[#12304A] hover:bg-[#193F61] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A6B6] focus-visible:ring-offset-2"
              >
                Get a Free Quote
              </button>
            </div>
          </div>

          {/* Right Column: Documentary Photograph */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="flex-1 min-h-[300px] sm:min-h-[380px] rounded-xl overflow-hidden border border-slate-200 bg-[#F6F9FB]">
              <ResilientImage
                src={HERO_IMAGE.src}
                alt="AquaCare technicians cleaning an overhead water storage tank with protective gloves, scrubbing brush, and wet vacuum equipment"
                fallbackTitle="Careful Water Tank Cleaning"
                className="w-full h-full object-cover object-center"
              />
            </div>
            <p className="mt-2.5 text-xs text-[#263746]/70">
              Illustrative demonstration photograph showing protective gloves,
              apron, and non-abrasive tank scrubbing tools.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
