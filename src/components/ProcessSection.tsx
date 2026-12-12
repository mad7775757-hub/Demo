import {PROCESS_STEPS} from '../config/siteConfig';

export function ProcessSection() {
  return (
    <section
      id="process"
      className="bg-[#F6F9FB] py-16 sm:py-20 lg:py-24 border-b border-slate-200/80"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12 sm:mb-14">
          <p className="text-sm font-medium text-[#16A6B6] mb-2">
            Our Cleaning Process
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#12304A] [text-wrap:balance]">
            Four Structured Steps From Inspection to Final Check
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#263746]">
            A clear, consistent workflow helps ensure every tank is cleaned
            carefully without leaving clutter behind on your terrace or
            courtyard.
          </p>
        </div>

        {/* Desktop: Horizontal 4-Step Flow | Mobile: Vertical Timeline */}
        <div className="relative">
          {/* Desktop horizontal connector rail */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-6 left-6 right-6 h-px bg-slate-300"
          />

          <ol className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-6 relative">
            {PROCESS_STEPS.map((step, idx) => {
              const isLast = idx === PROCESS_STEPS.length - 1;
              return (
                <li
                  key={step.stepNumber}
                  className="relative pl-14 md:pl-0 flex flex-col"
                >
                  {/* Mobile vertical timeline connector rail */}
                  {!isLast && (
                    <span
                      aria-hidden="true"
                      className="md:hidden absolute left-5 top-11 bottom-[-2rem] w-px bg-slate-300"
                    />
                  )}

                  {/* Step Number Indicator */}
                  <div className="absolute left-0 top-0 md:static w-10 h-10 md:w-12 md:h-12 rounded-full bg-white border border-[#12304A] text-[#12304A] flex items-center justify-center text-sm font-bold tabular-nums z-10 md:mb-5 shrink-0">
                    {step.stepNumber}
                  </div>

                  <div className="bg-white border border-slate-200 rounded-xl p-5 flex-1">
                    <span className="block text-xs font-medium text-[#16A6B6] mb-1">
                      Step {idx + 1}
                    </span>
                    <h3 className="text-lg font-bold text-[#12304A] mb-2">
                      {step.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#263746]">
                      {step.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
