export type BusinessNiche =
  | 'Dentist'
  | 'MedicalClinic'
  | 'LocalBusiness'
  | 'PhotographyBusiness'
  | 'BeautySalon';

export type TreatmentCategory = 'All' | 'Cosmetic' | 'Implants' | 'General';

export type PackageCategoryKey = 'Whitening & Smile' | 'Clear Aligners' | 'Implants & RCT';

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  category: Exclude<TreatmentCategory, 'All'>;
  shortDescription: string;
  fullDescription: string;
  priceRange: string;
  duration: string;
  badge?: string;
  featuredTier?: 'primary' | 'dark' | 'standard';
  iconName: 'Sparkles' | 'ShieldCheck' | 'Smile' | 'HeartHandshake' | 'Sun' | 'Baby';
  procedureSteps: string[];
  faqs: FaqItem[];
}

export interface LocalityItem {
  slug: string;
  name: string;
  city: string;
  postalCode: string;
  landmarks: string[];
  description: string;
  highlights: string[];
  faqs: FaqItem[];
}

export interface OpeningHoursItem {
  dayOfWeek: string[];
  opens: string;
  closes: string;
  label: string;
}

export interface PackageTier {
  id: string;
  tierLabel: string;
  subtitle: string;
  price: string;
  originalPrice?: string;
  savingsBadge?: string;
  isFeatured?: boolean;
  features: string[];
  ctaText: string;
}

export interface PackageCategoryGroup {
  category: PackageCategoryKey;
  tiers: [PackageTier, PackageTier, PackageTier];
}

export interface AddOnItem {
  name: string;
  duration: string;
  price: string;
}

export interface ComparisonTableRow {
  feature: string;
  essential: string;
  signature: string;
  vip: string;
}

export interface ReviewItem {
  id: string;
  name: string;
  initials: string;
  bookedPackage: string;
  treatment: string;
  rating: number;
  date: string;
  text: string;
}

export interface DoctorProfile {
  slug: string;
  name: string;
  initials: string;
  role: string;
  degrees: string;
  registrationNumber: string;
  experience: string;
  locationBadge: string;
  quote: string;
  bio: string;
  credentials: string[];
}

export interface SiteConfig {
  shortName: string;
  subtitle: string;
  name: string;
  niche: BusinessNiche;
  nicheLabel: string;
  tagline: string;
  description: string;
  url: string;
  logo: string;
  ogImage: string;
  priceRange: string;
  phone: string;
  whatsappNumber: string;
  email: string;
  bookingUrl?: string;
  address: {
    street: string;
    locality: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
    landmark: string;
  };
  geo: {
    latitude: number;
    longitude: number;
  };
  googleMapsUrl: string;
  googleMapsEmbedUrl: string;
  openingHours: OpeningHoursItem[];
  valueBanner: string;
  hero: {
    pill: string;
    headline: string;
    subheadline: string;
    image: string;
  };
  packageGroups: PackageCategoryGroup[];
  addOnMenu: AddOnItem[];
  comparisonTable: ComparisonTableRow[];
  transparencyPromises: string[];
  doctor: DoctorProfile;
  reviews: ReviewItem[];
  services: ServiceItem[];
  localities: LocalityItem[];
  faqs: FaqItem[];
  socials: {
    instagram?: string;
    facebook?: string;
    justdial?: string;
    practo?: string;
    googleReviewsUrl?: string;
    ratingValue: number;
    reviewCount: number;
  };
}

export const siteConfig: SiteConfig = {
  shortName: 'Arvane Dental',
  subtitle: 'TRANSPARENT SMILE PACKAGES',
  name: 'Arvane Dental Clinic',
  niche: 'Dentist',
  nicheLabel: 'Dental Clinic',
  tagline: 'Transparent dental & smile packages in Jaipur. Zero hidden costs.',
  description:
    'Upfront dental whitening, clear aligner, and zirconia implant packages in Raja Park, Jaipur led by Dr. Aian Khan. Zero surprise add-ons.',
  url: 'https://arvanedental.vercel.app',
  logo: '/images/hero-studio.jpg',
  ogImage: '/images/hero-studio.jpg',
  priceRange: '₹₹',
  phone: '63772732XX',
  whatsappNumber: '9163772732XX',
  email: 'care@arvanedental.in',
  bookingUrl: 'https://cal.com/example/consultation',
  address: {
    street: '362/1, Lane No. 1, Behind Ramada Hotel',
    locality: 'Raja Park',
    city: 'Jaipur',
    state: 'Rajasthan',
    postalCode: '302004',
    country: 'IN',
    landmark: 'Behind Ramada Hotel, Raja Park (Near Bees Dukaan)',
  },
  geo: {
    latitude: 26.8986,
    longitude: 75.8266,
  },
  googleMapsUrl: 'https://maps.google.com/?q=26.8986,75.8266',
  googleMapsEmbedUrl:
    'https://www.google.com/maps?q=Raja+Park+Jaipur+Rajasthan+302004&output=embed',
  openingHours: [
    {
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '09:30',
      closes: '20:00',
      label: '9:30 AM – 1:30 PM & 5:30 PM – 8:00 PM',
    },
    {
      dayOfWeek: ['Sunday'],
      opens: '11:00',
      closes: '13:30',
      label: '11:00 AM – 1:30 PM (By Appointment)',
    },
  ],
  valueBanner:
    'Monthly Smile Offer: Save up to 25% on Signature Dental Packages • 100% Upfront Rate Card',
  hero: {
    pill: '100% Transparent Rate Card • No Surprise Add-Ons',
    headline: 'Choose a dental package built for your exact needs.',
    subheadline:
      'No confusing quotes or last-minute charges. Pick your tier, lock your price in 30 seconds, and pay at the clinic.',
    image: '/images/hero-studio.jpg',
  },
  packageGroups: [
    {
      category: 'Whitening & Smile',
      tiers: [
        {
          id: 'smile-essential',
          tierLabel: 'Essential Clean & Polish',
          subtitle: 'For routine maintenance & fresh breath.',
          price: '₹1,499',
          features: [
            'MDS Dentist Oral Checkup & Shade Scan',
            'Ultrasonic Scaling & Tartar Removal',
            'Air-Flow Stain Polishing',
            'Desensitising Mineral Rinse',
            'Written Preventive Care Plan',
          ],
          ctaText: 'Book Essential',
        },
        {
          id: 'smile-signature',
          tierLabel: 'Signature Laser Brightening',
          subtitle: 'Everything included for 5-shade whitening.',
          price: '₹7,499',
          originalPrice: '₹9,999',
          savingsBadge: 'Save ₹2,500',
          isFeatured: true,
          features: [
            'Everything in Essential Clean & Polish',
            '3-Cycle Biolase Cold-Light Laser Whitening',
            'Protective Gingival Gum Barrier',
            'FREE Bonus: Take-Home Desensitising Gel',
            'FREE Bonus: 6-Month Shade Touch-Up Check',
            '45-Minute Single Visit Completion',
            'Zero Enamel Sensitivity Protocol',
          ],
          ctaText: 'Book Signature Package',
        },
        {
          id: 'smile-vip',
          tierLabel: 'VIP Bridal / Porcelain Suite',
          subtitle: 'Priority slots, 3D smile design & veneers.',
          price: '₹24,999',
          features: [
            'Priority Weekend / Evening Private Suite',
            '3Shape 3D Digital Smile Design Preview',
            'Laser Whitening + 2 Ultra-Thin Composite/E-Max Veneers',
            'Custom Nightguard Protection Tray',
            '1-on-1 Consultation with Dr. Aian Khan',
            '2-Year Shade & Bonding Warranty',
            'Complimentary 12-Month Polish Visits',
          ],
          ctaText: 'Book VIP Experience',
        },
      ],
    },
    {
      category: 'Clear Aligners',
      tiers: [
        {
          id: 'align-essential',
          tierLabel: 'Essential Express Arch',
          subtitle: 'For mild front spacing or minor relapse.',
          price: '₹44,999',
          features: [
            '60-Second 3Shape 3D Intraoral Scan',
            'Up to 10 Custom Clear Aligner Trays',
            'Digital Alignment Outcome Preview',
            'Bi-Monthly Progress Checkups',
            '1 Set of Clear Retainers Included',
          ],
          ctaText: 'Book Essential',
        },
        {
          id: 'align-signature',
          tierLabel: 'Signature Full-Smile Align',
          subtitle: 'Complete upper & lower alignment with retainers.',
          price: '₹69,999',
          originalPrice: '₹88,000',
          savingsBadge: 'Save ₹18,001',
          isFeatured: true,
          features: [
            '3Shape 3D Scan + Digital Video Simulation',
            'Unlimited Trays (6–12 Months Protocol)',
            'FREE Bonus: Laser Whitening After Completion',
            'FREE Bonus: 2 Sets of Vivera-Grade Retainers',
            'Zero-Cost EMI Options Available',
            'Direct WhatsApp Monitoring with Dr. Aian Khan',
            '1-Year Post-Treatment Refinement Cover',
          ],
          ctaText: 'Book Signature Package',
        },
        {
          id: 'align-vip',
          tierLabel: 'VIP Executive Invisalign',
          subtitle: 'Global SmartTrack trays & priority concierge.',
          price: '₹1,15,000',
          features: [
            'Certified Global SmartTrack Aligner System',
            'Complex Bite & Crowding Correction',
            '3D Smile Design + Gum Contouring',
            'Laser Whitening + Polishing Included',
            '3 Sets of Premium Retainers',
            'Priority Same-Day Replacement Trays',
            '5-Year Retention Follow-Up Plan',
          ],
          ctaText: 'Book VIP Experience',
        },
      ],
    },
    {
      category: 'Implants & RCT',
      tiers: [
        {
          id: 'imp-essential',
          tierLabel: 'Single-Sitting RCT + Cap',
          subtitle: 'Complete painless tooth salvage in 1 visit.',
          price: '₹7,999',
          features: [
            'Digital X-Ray & Topical Numbing Gel',
            '45-Min Rotary Single-Sitting Root Canal',
            'Full-Contour PFM / Ceramic Crown',
            'Class-B Autoclave Sterile Instruments',
            '2-Year Crown Fit Warranty',
          ],
          ctaText: 'Book Essential',
        },
        {
          id: 'imp-signature',
          tierLabel: 'Signature Keyhole Implant',
          subtitle: 'US-FDA implant + monolithic zirconia crown.',
          price: '₹24,999',
          originalPrice: '₹32,000',
          savingsBadge: 'Save ₹7,001',
          isFeatured: true,
          features: [
            '3D CBCT Digital Jaw Scan Included',
            'US-FDA Approved Titanium Dental Implant',
            'Custom Shade-Matched Zirconia Crown',
            'FREE Bonus: Post-Op Care Kit & Medications',
            'FREE Bonus: Annual Implant Hygiene Check',
            'Painless Keyhole Placement Protocol',
            '15-Year Implant Structural Warranty',
          ],
          ctaText: 'Book Signature Package',
        },
        {
          id: 'imp-vip',
          tierLabel: 'VIP Swiss Straumann Suite',
          subtitle: 'Swiss Straumann implant with 1-day loading.',
          price: '₹42,999',
          features: [
            'Swiss Straumann Roxolid SLActive Implant',
            '3D Surgical Guide for Zero-Stitch Precision',
            'Immediate Temporary Tooth in 24 Hours',
            'Hand-Layered E-Max / Zirconia Final Crown',
            'Priority Direct Line to Dr. Aian Khan',
            'Lifetime Implant Fixture Warranty',
            'Complimentary Bi-Annual Cleanings (2 Yrs)',
          ],
          ctaText: 'Book VIP Experience',
        },
      ],
    },
  ],
  addOnMenu: [
    { name: 'Digital 3D Intraoral Smile Scan', duration: '15 mins', price: '+ ₹999' },
    { name: 'Ultrasonic Scaling & Polishing', duration: '30 mins', price: '+ ₹1,200' },
    { name: 'Tooth-Colored Composite Filling', duration: '25 mins', price: '+ ₹1,500' },
    { name: 'Pediatric Fluoride Varnish', duration: '20 mins', price: '+ ₹800' },
    { name: 'Clear Orthodontic Retainer (Per Arch)', duration: '30 mins', price: '+ ₹3,500' },
    { name: 'Laser Gum Depigmentation / Contour', duration: '40 mins', price: '+ ₹4,500' },
  ],
  comparisonTable: [
    {
      feature: 'Session Duration',
      essential: '30–45 Mins',
      signature: '45–60 Mins (Unhurried)',
      vip: '60+ Mins Private Suite',
    },
    {
      feature: 'Technology & Materials',
      essential: 'Standard Clinical Grade',
      signature: 'US-FDA Biolase & 3D Scan',
      vip: 'Swiss Straumann / SmartTrack',
    },
    {
      feature: 'MDS Specialist Review',
      essential: 'Included',
      signature: '1-on-1 with Dr. Aian Khan',
      vip: 'Priority Direct Access',
    },
    {
      feature: 'Free Follow-Up / Touch-Up',
      essential: '1 Checkup',
      signature: '6-Month Free Review + Bonus',
      vip: '2-Year Complimentary Care',
    },
    {
      feature: 'Rescheduling Flexibility',
      essential: '24-Hr Notice',
      signature: 'Same-Day Free Reschedule',
      vip: 'Instant Priority Slot Swap',
    },
  ],
  transparencyPromises: [
    'All-inclusive package pricing — taxes and consumables clearly stated upfront.',
    'Zero forced upselling at checkout — pay the exact rate listed on this page.',
    'Pay at the clinic after consultation via UPI, Card, or 0% EMI.',
  ],
  doctor: {
    slug: 'dr-aian-khan',
    name: 'Dr. Aian Khan',
    initials: 'AK',
    role: 'Chief Implantologist & Cosmetic Dentist',
    degrees: 'BDS, MDS — Periodontology & Oral Implantology',
    registrationNumber: 'Reg. No. RJ-4821-MDS',
    experience: '10+ Years',
    locationBadge: 'Raja Park, Jaipur',
    quote:
      'Transparent pricing builds instant trust—patients should know the exact package cost before sitting in the chair.',
    bio: 'Dr. Aian Khan leads Arvane Dental Clinic with flat, transparent dental packages and 3D digital workflows.',
    credentials: [
      'BDS, MDS — Periodontology & Oral Implantology',
      'Flat upfront package pricing with zero hidden lab fees',
      '7-step Class-B autoclave sterilisation',
    ],
  },
  reviews: [
    {
      id: 'rev-1',
      name: 'Priya Mathur',
      initials: 'PM',
      bookedPackage: 'Booked: Signature Laser Brightening',
      treatment: 'Laser Whitening',
      rating: 5,
      date: '2 weeks ago',
      text: 'Worth every rupee! Exact same ₹7,499 price charged as shown on the website, and my teeth brightened 5 shades without any sensitivity.',
    },
    {
      id: 'rev-2',
      name: 'Meera Khandelwal',
      initials: 'MK',
      bookedPackage: 'Booked: Signature Full-Smile Align',
      treatment: 'Clear Aligners',
      rating: 5,
      date: '1 month ago',
      text: 'Loved knowing the full aligner cost plus free retainers upfront. No surprise lab charges at all.',
    },
    {
      id: 'rev-3',
      name: 'Ankur Agarwal',
      initials: 'AA',
      bookedPackage: 'Booked: Signature Keyhole Implant',
      treatment: 'Dental Implant',
      rating: 5,
      date: '3 weeks ago',
      text: '3D CBCT scan, implant, and zirconia crown were all bundled cleanly in one transparent package.',
    },
  ],
  services: [
    {
      id: 'laser-whitening',
      slug: 'laser-teeth-whitening-jaipur',
      title: 'Signature Laser Whitening',
      category: 'Cosmetic',
      shortDescription:
        'Flat ₹7,499 all-inclusive Biolase laser whitening with free desensitising gel.',
      fullDescription:
        '3-cycle Biolase Cold-Light Laser Whitening with ultrasonic scaling and mineral desensitising.',
      priceRange: '₹7,499 (Save ₹2,500)',
      duration: '45 Mins',
      badge: 'Best Value',
      featuredTier: 'primary',
      iconName: 'Sun',
      procedureSteps: [
        'Ultrasonic scaling & air-flow polishing',
        'Gum barrier protection & mineral gel',
        '3 cycles of cold-light laser activation',
      ],
      faqs: [
        {
          question: 'Is scaling included in the ₹7,499 whitening package?',
          answer: 'Yes, ultrasonic scaling and polishing are 100% included.',
        },
      ],
    },
    {
      id: 'clear-aligners',
      slug: 'clear-aligners-braces-jaipur',
      title: 'Clear Aligner Packages',
      category: 'Cosmetic',
      shortDescription:
        'Transparent flat-rate aligner tiers starting ₹44,999 with retainers included.',
      fullDescription:
        '3Shape 3D-scanned clear aligners with digital outcome preview and zero-cost EMI.',
      priceRange: '₹44,999 – ₹1,15,000',
      duration: '6–14 Months',
      featuredTier: 'standard',
      iconName: 'Smile',
      procedureSteps: [
        '60-second 3Shape 3D scan',
        'Custom sequential aligner trays',
        'Retainers & whitening bonus',
      ],
      faqs: [
        {
          question: 'Are retainers charged separately after aligners?',
          answer: 'No, retainers are included in all our Clear Aligner packages.',
        },
      ],
    },
    {
      id: 'dental-implants',
      slug: 'dental-implants-jaipur',
      title: 'All-Inclusive Implant Packages',
      category: 'Implants',
      shortDescription:
        'Bundled CBCT scan + US-FDA implant + zirconia crown at ₹24,999.',
      fullDescription:
        'Guided keyhole implant placement with 3D CBCT planning and custom zirconia crown.',
      priceRange: '₹24,999 – ₹42,999',
      duration: 'From 1-Day Loading',
      featuredTier: 'dark',
      iconName: 'ShieldCheck',
      procedureSteps: [
        '3D CBCT scan & bone check',
        'Keyhole implant placement',
        'Custom zirconia crown fixation',
      ],
      faqs: [
        {
          question: 'Does ₹24,999 include both the implant and the crown?',
          answer: 'Yes, it covers the CBCT scan, titanium implant, and final zirconia crown.',
        },
      ],
    },
    {
      id: 'painless-root-canal',
      slug: 'painless-root-canal-jaipur',
      title: 'Single-Sitting RCT + Cap',
      category: 'General',
      shortDescription:
        'Complete painless root canal + ceramic crown bundled at ₹7,999.',
      fullDescription:
        'Apex-locator guided single-sitting root canal therapy with full-contour ceramic crown.',
      priceRange: '₹7,999',
      duration: '45 Mins',
      featuredTier: 'standard',
      iconName: 'HeartHandshake',
      procedureSteps: [
        'Digital X-ray & numbing gel',
        '45-minute rotary cleaning',
        'Full-contour crown fit',
      ],
      faqs: [
        {
          question: 'Is the crown included in ₹7,999?',
          answer: 'Yes, both the single-sitting RCT and ceramic crown are included.',
        },
      ],
    },
  ],
  localities: [
    {
      slug: 'raja-park',
      name: 'Raja Park',
      city: 'Jaipur',
      postalCode: '302004',
      landmarks: ['Behind Ramada Hotel', '2 mins from Bees Dukaan', 'M.D. Road'],
      description:
        'Transparent dental packages at 362/1, Lane No. 1 behind Ramada Hotel, Raja Park, Jaipur.',
      highlights: [
        '100% upfront package rates',
        'Led by Dr. Aian Khan (BDS, MDS)',
        '0% EMI & UPI accepted',
      ],
      faqs: [
        {
          question: 'Where is Arvane Dental Clinic located?',
          answer: '362/1, Lane No. 1, Behind Ramada Hotel, Raja Park, Jaipur 302004.',
        },
      ],
    },
    {
      slug: 'adarsh-nagar',
      name: 'Adarsh Nagar',
      city: 'Jaipur',
      postalCode: '302004',
      landmarks: ['Bees Dukaan', 'Acharya Kriplani Marg', '2 mins from Raja Park'],
      description:
        'Flat-rate dental whitening, clear aligners, and implant packages 2 minutes from Bees Dukaan, Adarsh Nagar.',
      highlights: [
        'Zero hidden lab or X-ray fees',
        'Same-day package slot locking',
        'Class-B sterile suite',
      ],
      faqs: [
        {
          question: 'Can I pay after service at the clinic?',
          answer: 'Yes, you lock your package online and pay at the clinic.',
        },
      ],
    },
    {
      slug: 'tilak-nagar',
      name: 'Tilak Nagar',
      city: 'Jaipur',
      postalCode: '302004',
      landmarks: ['JLN Marg', 'Tilak Nagar Park', 'C-Scheme'],
      description:
        'All-inclusive dental packages for residents of Tilak Nagar and C-Scheme.',
      highlights: [
        'Save up to 25% on Signature packages',
        'Written warranty on crowns & implants',
        'Easy parking outside our Raja Park clinic',
      ],
      faqs: [
        {
          question: 'Are EMI options available for aligner & implant packages?',
          answer: 'Yes, 0% interest EMI options are available.',
        },
      ],
    },
  ],
  faqs: [
    {
      question: 'Kya website par likhe package prices final hain ya clinic par extra charges lagte hain?',
      answer:
        'Website par dikhaye gaye package rates 100% transparent aur all-inclusive hain. Agar aap khud koi optional add-on choose karein tabhi extra charge hota hai.',
    },
    {
      question: 'Kya mujhe booking ke time advance payment karni hogi?',
      answer:
        'Nahi! Aap 30 seconds me apna package price lock kar sakte hain aur payment clinic par consultation ya treatment ke baad kar sakte hain.',
    },
    {
      question: 'Kya main apna package upgrade ya customize kar sakta hoon?',
      answer:
        'Haan, aap Essential se Signature par upgrade kar sakte hain ya Add-On menu se apna custom combo bana sakte hain.',
    },
    {
      question: 'Kya UPI, Credit Card, aur No-Cost EMI available hai?',
      answer:
        'Haan, UPI, Debit/Credit Cards, Cash aur Clear Aligners / Implants par 0% EMI options available hain.',
    },
  ],
  socials: {
    instagram: 'https://www.instagram.com/arvanedental/',
    googleReviewsUrl: 'https://maps.google.com/?q=26.8986,75.8266',
    ratingValue: 4.9,
    reviewCount: 740,
  },
};
