import {useEffect, useState} from 'react';
import {X} from 'lucide-react';
import {GALLERY_ITEMS, type GalleryItem} from '../config/siteConfig';
import {ResilientImage} from './ResilientImage';

type FilterCategory = 'All' | GalleryItem['category'];

const FILTER_OPTIONS: FilterCategory[] = [
  'All',
  'Tank Cleaning',
  'Equipment',
  'Comparison',
];

function EquipmentPlateVisual() {
  const tools = [
    {
      code: '01',
      name: 'High-Pressure Jet Washer',
      detail: 'Directed rinse for tank walls, corners, and lids',
    },
    {
      code: '02',
      name: 'Submersible Dewatering Pump',
      detail: 'Controlled draining for sumps and deep reservoirs',
    },
    {
      code: '03',
      name: 'Wet-Dry Sludge Vacuum',
      detail: 'Extraction of settled silt and residual wash water',
    },
    {
      code: '04',
      name: 'Non-Abrasive Scrubbing Brushes',
      detail: 'Long-reach soft bristles safe for polymer and concrete',
    },
  ];

  return (
    <div className="w-full h-full bg-[#F6F9FB] p-4 sm:p-5 flex flex-col justify-between gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2.5">
        <span className="text-xs font-semibold text-[#12304A]">
          Standard Field Equipment Kit
        </span>
        <span className="text-xs text-[#16A6B6] font-medium">
          Field Kit Overview
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2.5 sm:gap-3 my-auto">
        {tools.map((tool) => (
          <div
            key={tool.code}
            className="bg-white border border-slate-200 rounded-lg p-2.5 sm:p-3"
          >
            <span className="text-[11px] font-semibold text-[#16A6B6] tabular-nums">
              {tool.code}
            </span>
            <p className="text-xs font-bold text-[#12304A] mt-0.5 leading-snug">
              {tool.name}
            </p>
            <p className="text-[11px] text-[#263746]/80 mt-1 leading-snug">
              {tool.detail}
            </p>
          </div>
        ))}
      </div>

      <div className="border-t border-slate-200 pt-2.5 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-[11px] text-[#263746]/75">
        <span>Prepared prior to tank entry</span>
        <span>Gloves &amp; boots PPE included</span>
      </div>
    </div>
  );
}

export function GallerySection() {
  const [selectedCategory, setSelectedCategory] = useState<FilterCategory>('All');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxItem(null);
      }
    };
    if (lightboxItem) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxItem]);

  const filteredItems =
    selectedCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <section
      id="gallery"
      className="bg-white py-16 sm:py-20 lg:py-24 border-b border-slate-200/80"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#16A6B6] mb-2">
              Project Gallery
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#12304A] [text-wrap:balance]">
              See the Cleaning Process
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#263746]">
              A visual walkthrough of rooftop rinsing, sump dewatering, field
              equipment preparation, and interior tank cleaning stages (for
              process illustration).
            </p>
          </div>

          {/* Interactive Category Filter */}
          <div
            role="tablist"
            aria-label="Filter gallery items"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F6F9FB] border border-slate-200 rounded-lg self-start md:self-auto"
          >
            {FILTER_OPTIONS.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[36px] px-3 py-1.5 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A6B6] ${
                    isActive
                      ? 'bg-[#12304A] text-white'
                      : 'text-[#263746] hover:text-[#12304A] hover:bg-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <figure
              key={item.id}
              className={`border border-slate-200 rounded-xl overflow-hidden bg-white flex flex-col ${
                item.isComparison && selectedCategory === 'All'
                  ? 'sm:col-span-2 lg:col-span-2'
                  : ''
              }`}
            >
              <button
                type="button"
                onClick={() => setLightboxItem(item)}
                className="group text-left flex flex-col flex-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#16A6B6]"
              >
                <div
                  className={`w-full border-b border-slate-200 bg-[#F6F9FB] ${
                    item.isEquipmentPlate
                      ? 'flex-1 flex flex-col'
                      : item.isComparison && selectedCategory === 'All'
                        ? 'overflow-hidden aspect-[16/9] sm:aspect-[2/1]'
                        : 'overflow-hidden aspect-[4/3]'
                  }`}
                >
                  {item.isEquipmentPlate ? (
                    <EquipmentPlateVisual />
                  ) : (
                    <ResilientImage
                      src={item.image}
                      alt={item.imageAlt}
                      fallbackTitle={item.title}
                      className="w-full h-full object-cover object-center transition-transform duration-200 group-hover:scale-[1.02]"
                    />
                  )}
                </div>

                <figcaption className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#16A6B6] font-medium mb-1">
                      <span>{item.category}</span>
                      <span aria-hidden="true" className="text-slate-300">
                        ·
                      </span>
                      <span className="text-[#263746]/70">
                        Process Preview
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-[#12304A] mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#263746]">
                      {item.caption}
                    </p>
                  </div>

                  {item.isComparison && (
                    <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-medium text-[#12304A]">
                      <span>Left: Settled silt before cleaning</span>
                      <span>Right: Cleaned &amp; rinsed surface</span>
                    </div>
                  )}
                </figcaption>
              </button>
            </figure>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#12304A]/70 backdrop-blur-[2px]"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="bg-white border border-slate-200 rounded-xl max-w-3xl w-full overflow-hidden shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-slate-200">
              <div>
                <p className="text-xs font-medium text-[#16A6B6]">
                  {lightboxItem.category} · Process Preview
                </p>
                <h3
                  id="lightbox-title"
                  className="text-lg font-bold text-[#12304A]"
                >
                  {lightboxItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close image preview"
                className="inline-flex items-center justify-center w-10 h-10 text-slate-500 hover:text-[#12304A] hover:bg-[#F6F9FB] rounded-lg transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div
              className={`w-full bg-[#F6F9FB] border-b border-slate-200 ${
                lightboxItem.isEquipmentPlate
                  ? 'max-h-[70vh] overflow-y-auto'
                  : 'aspect-[16/10]'
              }`}
            >
              {lightboxItem.isEquipmentPlate ? (
                <EquipmentPlateVisual />
              ) : (
                <ResilientImage
                  src={lightboxItem.image}
                  alt={lightboxItem.imageAlt}
                  fallbackTitle={lightboxItem.title}
                  className="w-full h-full object-contain bg-slate-950"
                />
              )}
            </div>

            <div className="px-5 py-4 bg-white">
              <p className="text-sm text-[#263746] leading-relaxed">
                {lightboxItem.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
