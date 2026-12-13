export interface ServiceItem {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  image: string;
  imageAlt: string;
  tankTypes: string[];
  scope: string[];
  typicalDuration: string;
}

export interface ProcessStep {
  stepNumber: string;
  title: string;
  description: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Tank Cleaning' | 'Equipment' | 'Comparison';
  caption: string;
  image?: string;
  imageAlt: string;
  isEquipmentPlate?: boolean;
  isComparison?: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

/**
 * Centralized business contact configuration for यथार्थ टैंक सफाई.
 */
export const SITE_CONFIG = {
  businessName: 'यथार्थ टैंक सफाई',
  brandShort: 'यथार्थ टैंक सफाई',
  tagline: 'Clean Water Starts With a Clean Tank.',
  location:
    'Front of Rajkiya Ambedkar Chatravas, Pilli Kothi Tiraha, Yatharth Colony, Jagannath Patti, Jaunpur, Uttar Pradesh 222001',
  shortLocation: 'Pilli Kothi Tiraha, Jagannath Patti, Jaunpur',
  city: 'Jaunpur',
  phoneDisplay: '083549 29941',
  phoneHref: 'tel:+918354929941',
  whatsappDigits: '918354929941',
  workingHours: 'Open 24 hours',
  workingHoursDetail: 'Monday – Sunday, Open 24 hours',
  defaultWhatsappMessage:
    'Hello यथार्थ टैंक सफाई, I would like to enquire about your water tank cleaning services.',
  mapTitle: 'Map of यथार्थ टैंक सफाई',
  mapQuery:
    'यथार्थ टैंक सफाई, Front of Rajkiya Ambedkar Chatravas, Pilli Kothi Tiraha, Yatharth Colony, Jagannath Patti, Jaunpur, Uttar Pradesh 222001',
  fallbackAddressQuery:
    'Pilli Kothi Tiraha, Yatharth Colony, Jagannath Patti, Jaunpur, Uttar Pradesh 222001',
} as const;

export function buildWhatsappUrl(customMessage?: string): string {
  const message = customMessage ?? SITE_CONFIG.defaultWhatsappMessage;
  return `https://wa.me/${SITE_CONFIG.whatsappDigits}?text=${encodeURIComponent(message)}`;
}

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_team_tank_regraded_1797099020209.jpg',
  alt: 'Water tank cleaning technicians in navy uniforms cleaning a large residential rooftop water storage tank using scrubbing and wet vacuum equipment',
};

export const WHY_CHOOSE_IMAGE = {
  src: '/src/assets/images/why_choose_field_care_1797100905786.jpg',
  alt: 'Technician in navy uniform, face mask, yellow gloves, and shoe covers standing on a step stool to scrub an upright white rooftop water tank alongside a wet-dry vacuum and hose',
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'overhead-tank-cleaning',
    title: 'Overhead Water Tank Cleaning',
    shortTitle: 'Overhead Tank Cleaning',
    description:
      'Cleaning and removal of accumulated dirt and deposits from overhead water tanks.',
    image: '/src/assets/images/service_overhead_enhanced_1797098397774.jpg',
    imageAlt:
      'Technician wearing blue uniform, cap, face mask, and yellow gloves spraying the interior wall of an open overhead water storage tank',
    tankTypes: [
      'Rooftop plastic / polymer tanks (500 L to 5,000 L+)',
      'Loft and terrace-mounted water tanks',
      'Overhead concrete storage tanks',
    ],
    scope: [
      'Draining remaining water and clearing settled sludge from the tank floor',
      'Scrubbing interior walls, corners, and lid surfaces with non-abrasive brushes',
      'High-pressure rinsing and final check of inlet, outlet, and overflow fittings',
    ],
    typicalDuration: 'Typically 60 to 90 minutes per standard residential tank',
  },
  {
    id: 'underground-tank-cleaning',
    title: 'Underground Water Tank Cleaning',
    shortTitle: 'Underground Tank Cleaning',
    description:
      'Thorough cleaning of underground water storage tanks.',
    image: '/src/assets/images/service_underground_enhanced_1797098806195.jpg',
    imageAlt:
      'Technician in navy uniform, gloves, face mask, and blue shoe covers pressure-cleaning an open underground water sump tank with pump and wet vacuum equipment',
    tankTypes: [
      'Residential courtyard concrete sumps',
      'Basement water storage reservoirs',
      'Sub-surface masonry and RCC storage tanks',
    ],
    scope: [
      'Controlled dewatering using a submersible pump and sludge extraction',
      'Manual and pressurized cleaning of concrete walls, floor, and access ladders',
      'Clean-water rinse, residue removal, and tidy cover closure',
    ],
    typicalDuration: 'Typically 90 to 150 minutes depending on sump capacity and access',
  },
  {
    id: 'apartment-society-cleaning',
    title: 'Apartment & Society Tank Cleaning',
    shortTitle: 'Apartment & Society Tanks',
    description:
      'Water tank cleaning services for residential societies and apartment buildings.',
    image: '/src/assets/images/service_apartment_society_1797095622711.jpg',
    imageAlt:
      'Row of interconnected overhead water storage tanks on a multi-storey residential apartment building terrace',
    tankTypes: [
      'Multi-tank terrace batteries for residential blocks',
      'Shared underground society reservoirs',
      'Tower-wise overhead distribution tanks',
    ],
    scope: [
      'Scheduled tank-by-tank cleaning planned with society management to minimize supply disruption',
      'Coordinated dewatering, wall scrubbing, and high-pressure rinsing across linked tanks',
      'Post-cleaning inspection of tank lids and surrounding terrace piping area',
    ],
    typicalDuration: 'Planned per block schedule based on tank count and capacity',
  },
  {
    id: 'commercial-tank-cleaning',
    title: 'Commercial Tank Cleaning',
    shortTitle: 'Commercial Tank Cleaning',
    description:
      'Cleaning solutions for offices, shops and commercial properties.',
    image: '/src/assets/images/service_commercial_tank_1797095621902.jpg',
    imageAlt:
      'Commercial building water storage utility room with large industrial storage tanks and neat manifold piping',
    tankTypes: [
      'Office building overhead and utility room tanks',
      'Shops, clinics, showrooms, and small commercial establishments',
      'Stainless steel, panel, and concrete commercial storage tanks',
    ],
    scope: [
      'Flexible early-morning or off-peak scheduling to avoid disrupting business hours',
      'Systematic draining, interior deposit removal, and clean-water flushing',
      'Clean site handover around utility rooms, valves, and floor drains',
    ],
    typicalDuration: 'Scheduled based on tank volume and commercial operating hours',
  },
];

export const WHY_CHOOSE_POINTS = [
  {
    number: '01',
    title: 'Organized cleaning process',
    description:
      'Every visit follows a clear four-part workflow from initial inspection to final tidiness check, so work stays predictable and structured.',
  },
  {
    number: '02',
    title: 'Suitable cleaning approach for different tank types',
    description:
      'Plastic rooftop tanks, concrete sumps, and multi-tank manifolds each require appropriate tools and non-abrasive handling.',
  },
  {
    number: '03',
    title: 'Open 24 hours for flexible scheduling',
    description:
      'Appointments are available 24 hours a day, seven days a week across Jaunpur, helping you plan around household or commercial water usage.',
  },
  {
    number: '04',
    title: 'Residential and commercial service options',
    description:
      'From individual home overhead tanks to multi-storey residential societies and commercial premises, service scope is matched to the property.',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    stepNumber: '01',
    title: 'Inspection',
    description: 'Understand the tank type, size and cleaning requirements.',
  },
  {
    stepNumber: '02',
    title: 'Preparation',
    description: 'Prepare the work area and equipment.',
  },
  {
    stepNumber: '03',
    title: 'Cleaning',
    description: 'Remove accumulated dirt and clean the tank surfaces.',
  },
  {
    stepNumber: '04',
    title: 'Final Check',
    description: 'Review the completed work and ensure the area is left tidy.',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gallery-overhead',
    title: 'Rooftop tank wall rinsing',
    category: 'Tank Cleaning',
    caption:
      'High-pressure spray rinsing along the interior walls and rim of a residential rooftop water tank.',
    image: '/src/assets/images/service_overhead_tank_1797095620507.jpg',
    imageAlt:
      'Overhead rooftop water tank interior being rinsed with a high-pressure spray wand',
  },
  {
    id: 'gallery-underground',
    title: 'Sump dewatering & setup',
    category: 'Tank Cleaning',
    caption:
      'Submersible pump, hose layout, and portable work lighting positioned at an open concrete sump hatch.',
    image: '/src/assets/images/gallery_sump_dewatering_regraded_1797100668467.jpg',
    imageAlt:
      'Underground concrete water sump tank prepared with a submersible pump and portable work light',
  },
  {
    id: 'gallery-inspection',
    title: 'Technician inspecting a water tank',
    category: 'Tank Cleaning',
    caption:
      'Close inspection of the tank interior, rim, and fittings while scrubbing accumulated residue.',
    image: '/src/assets/images/hero_technician_tank_1797095621515.jpg',
    imageAlt:
      'Technician inspecting and cleaning a residential water tank on a rooftop',
  },
  {
    id: 'gallery-equipment',
    title: 'Cleaning equipment',
    category: 'Equipment',
    caption:
      'Core field kit prepared on-site for controlled draining, surface scrubbing, and clean-water rinsing.',
    imageAlt:
      'Overview of water tank cleaning equipment including submersible pump, high-pressure washer, wet vacuum, and soft brushes',
    isEquipmentPlate: true,
  },
  {
    id: 'gallery-before-after',
    title: 'Before and after cleaning comparison',
    category: 'Comparison',
    caption:
      'Side-by-side surface comparison showing settled floor silt prior to washing versus freshly rinsed concrete.',
    image: '/src/assets/images/gallery_before_after_tank_1797095623705.jpg',
    imageAlt:
      'Split comparison showing a concrete water tank interior before cleaning with sediment on the left and clean rinsed walls on the right',
    isComparison: true,
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-frequency',
    question: 'How often should a water tank be cleaned?',
    answer:
      'For most homes and residential buildings, cleaning water storage tanks every 6 months is a sensible routine, or sooner if you notice visible sediment, discolouration, or after seasonal monsoon dust and water supply fluctuations.',
  },
  {
    id: 'faq-tank-types',
    question: 'Do you clean overhead and underground tanks?',
    answer:
      'Yes. We clean both rooftop overhead tanks (plastic, polymer, and concrete) as well as underground concrete sumps and basement water storage tanks using equipment suited to each tank design.',
  },
  {
    id: 'faq-duration',
    question: 'How long does tank cleaning take?',
    answer:
      'A standard residential overhead tank typically takes around 60 to 90 minutes. Larger underground sumps, apartment society tank banks, and commercial storage tanks depend on tank capacity, access, and the amount of accumulated sediment.',
  },
  {
    id: 'faq-res-comm',
    question: 'Do you provide residential and commercial services?',
    answer:
      'Yes. यथार्थ टैंक सफाई serves independent houses, apartment complexes, residential societies, offices, shops, and commercial properties across Jaunpur, with scheduling arranged to reduce interruption to daily water use.',
  },
  {
    id: 'faq-booking',
    question: 'How can I book an appointment?',
    answer:
      'You can enquire directly on WhatsApp using the WhatsApp button on this page, call us anytime at 083549 29941 (Open 24 hours), or fill in the enquiry form below to organize your tank details before messaging us.',
  },
];
