import { 
  ServiceCategory, 
  Stat, 
  MissionItem, 
  ValueItem, 
  IndustryItem, 
  ReasonItem, 
  ComplianceItem, 
  SocialLink, 
  StrengthItem, 
  NavLink,
  CompanyInfo,
  ContactInfo
} from './types';

export const COMPANY_INFO: CompanyInfo = {
  name: 'Speedup Services',
  tagline: 'Integrated Facility Management & Manpower Solutions – Kingdom of Saudi Arabia',
  about: [
    'Speedup Services is a Saudi-based Facility Management and Manpower Supply company delivering reliable, efficient, and cost-effective support services across the Kingdom of Saudi Arabia.',
    'The company provides comprehensive facility management solutions and qualified manpower to support businesses in maintaining safe, clean, and productive environments.',
    'The company emphasizes timely service delivery, compliance with Saudi regulations, and client satisfaction.'
  ],
  vision: 'To become one of the leading facility management and manpower service providers in the Kingdom of Saudi Arabia by delivering excellence, reliability, and value to clients.',
  mission: 'To provide skilled and dependable manpower solutions while maintaining high operational standards and full compliance.'
};

export const NAV_LINKS: NavLink[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Industries', href: '#industries' },
  { label: 'Get Quotation', href: '#quote' },
];

export const STATS: Stat[] = [
  { label: 'Years Experience', value: '10+' },
  { label: 'Projects Completed', value: '500+' },
  { label: 'Skilled Manpower', value: '1000+' },
  { label: 'Client Satisfaction', value: '99%' },
];

export const MISSION_ITEMS: MissionItem[] = [
  { icon: 'Users', text: "To provide skilled and dependable manpower solutions" },
  { icon: 'TrendingUp', text: "To maintain high operational standards and service quality" },
  { icon: 'ShieldCheck', text: "To ensure full compliance with Saudi labor and safety regulations" },
  { icon: 'Handshake', text: "To build long-term partnerships based on trust and performance" }
];

export const VALUES: ValueItem[] = [
  { icon: 'ShieldCheck', title: 'Integrity', desc: 'Honesty and transparency in all our dealings.' },
  { icon: 'Rocket', title: 'Innovation', desc: 'Continuously improving our service delivery.' },
  { icon: 'Heart', title: 'Commitment', desc: 'Dedicated to our clients success.' },
];

export const INDUSTRIES: IndustryItem[] = [
  { name: "Corporate Offices", icon: 'Building2' },
  { name: "Industrial & Manufacturing Units", icon: 'Factory' },
  { name: "Construction Projects", icon: 'Construction' },
  { name: "Warehouses & Logistics", icon: 'Warehouse' },
  { name: "Hospitals & Clinics", icon: 'Hospital' },
  { name: "Educational Institutions", icon: 'GraduationCap' },
  { name: "Residential & Commercial Complexes", icon: 'Home' },
  { name: "Retail & Hospitality Sector", icon: 'ShoppingBag' }
];

export const REASONS: ReasonItem[] = [
  { title: "Professional Team", icon: 'Award', desc: "Highly skilled and experienced professionals." },
  { title: "Quick Deployment", icon: 'Zap', desc: "Fast mobilization to meet your urgent needs." },
  { title: "Legal Compliance", icon: 'Scale', desc: "Full adherence to Saudi labor regulations." },
  { title: "Quality Control", icon: 'Eye', desc: "Rigorous supervision and standards." },
  { title: "Transparent Pricing", icon: 'Tag', desc: "Competitive rates with no hidden costs." },
  { title: "24/7 Support", icon: 'Clock', desc: "Round-the-clock operational assistance." },
  { title: "Replacement Guarantee", icon: 'RotateCcw', desc: "Ensuring continuous service without interruption." }
];

export const COMPLIANCE_ITEMS: ComplianceItem[] = [
  { title: "Labor Law Compliance", desc: "Operating in full accordance with the regulations of the Kingdom of Saudi Arabia.", icon: 'CheckCircle' },
  { title: "GOSI Registration", desc: "Full registration and compliance with the General Organization for Social Insurance.", icon: 'Shield' },
  { title: "Health & Safety", desc: "Prioritizing workplace safety and employee welfare through rigorous standards.", icon: 'ClipboardCheck' },
  { title: "Proper Documentation", desc: "Ensuring all legal requirements and contractual obligations are met with transparency.", icon: 'FileText' }
];

export const STRENGTHS: StrengthItem[] = [
  { title: "Strong Recruitment Network", desc: "Access to a vast pool of qualified talent across various sectors.", icon: 'Network' },
  { title: "Dedicated Supervision", desc: "Dedicated supervisors for each site to ensure quality and accountability.", icon: 'UserCheck' },
  { title: "Customized Packages", desc: "Tailored service packages designed to meet specific client requirements.", icon: 'Settings' },
  { title: "Reliable Backup System", desc: "A robust backup workforce system to ensure zero service downtime.", icon: 'Shield' },
  { title: "Client Satisfaction", desc: "Unwavering commitment to delivering excellence and value to every client.", icon: 'Heart' }
];

export const SOCIAL_LINKS: SocialLink[] = [
  { icon: 'Facebook', href: 'https://facebook.com/speedupservices', label: 'Facebook' },
  { icon: 'Instagram', href: 'https://instagram.com/speedupservices', label: 'Instagram' },
  { icon: 'Linkedin', href: 'https://linkedin.com/company/speedupservices', label: 'LinkedIn' },
  { icon: 'Twitter', href: 'https://twitter.com/speedupservices', label: 'Twitter' },
];

/**
 * SERVICE TAXONOMY
 * Ordered array to preserve client-approved business structure.
 */
export const SERVICES: ServiceCategory[] = [
  {
    id: 'marketing',
    title: 'Marketing Services',
    description: 'Strategic brand activation and high-quality point of sale materials.',
    icon: 'Megaphone',
    subcategories: [
      {
        id: 'soft-posm',
        name: 'Soft POSM',
        items: [
          'Wobbler', 'Booklet', 'Flyer', 'Neck Tags', 'PR Kits', 'Promo Boxes', 
          'Outer Cartons', 'Business Cards', 'Paper Cup', 'Tissue Box', 'All Paper Based Items'
        ]
      },
      {
        id: 'hard-posm',
        name: 'Hard POSM',
        items: [
          'FSUs', 'Display Booth', 'Catman Solutions', 'Category Dressup', 
          'Gondola End', 'Counter Top', 'Glorifier', 'Shelf Tray', 'Divider'
        ]
      }
    ]
  },
  {
    id: 'creative',
    title: 'Creative Services',
    description: 'Innovative design and creative solutions to elevate your brand identity.',
    icon: 'Palette',
    subcategories: [
      {
        id: 'creative-offerings',
        name: 'Creative Offerings',
        items: ['Graphic Design', 'Brand Identity', 'Content Creation', 'Visual Strategy', 'Details pending client confirmation...']
      }
    ]
  },
  {
    id: 'digital',
    title: 'Digital Services',
    description: 'Comprehensive digital marketing and technology solutions for the modern market.',
    icon: 'Globe',
    subcategories: [
      {
        id: 'digital-offerings',
        name: 'Digital Offerings',
        items: ['Social Media Management', 'Digital Marketing', 'Web Development', 'SEO & SEM', 'Details pending client confirmation...']
      }
    ]
  },
  {
    id: 'logistics',
    title: 'Logistics',
    description: 'Reliable transportation and warehousing solutions for seamless supply chain operations.',
    icon: 'Truck',
    subcategories: [
      {
        id: 'transportation',
        name: 'Transportation',
        items: ['Primary Transportation', 'Secondary Transportation', 'Adhoc Transportation']
      },
      {
        id: 'warehousing',
        name: 'Warehousing',
        items: ['Ambient', 'Cold Chain']
      }
    ]
  },
  {
    id: 'facility',
    title: 'Facility Management',
    description: 'Comprehensive soft and hard services for building maintenance and efficiency.',
    icon: 'Building',
    subcategories: [
      {
        id: 'soft-services',
        name: 'Soft Services',
        items: [
          'Housekeeping Services', 'Office & Commercial Cleaning', 'Industrial Cleaning', 
          'Waste Management', 'Landscaping & Gardening', 'Pest Control Coordination', 
          'Pantry & Office Support Services'
        ]
      },
      {
        id: 'hard-services',
        name: 'Hard Services',
        items: [
          'Electrical Maintenance', 'HVAC Installation & Maintenance', 'Plumbing Services', 
          'Carpentry & Civil Maintenance', 'Building & Infrastructure Maintenance', 'Equipment Maintenance'
        ]
      }
    ]
  },
  {
    id: 'manpower',
    title: 'Manpower Supply',
    description: 'Qualified and dependable manpower solutions for diverse industrial needs.',
    icon: 'Users',
    subcategories: [
      {
        id: 'manpower-supply-services',
        name: 'Manpower Supply Services',
        items: [
          'Housekeeping Staff', 'Skilled Technicians (Electricians, Plumbers, HVAC)', 
          'Construction Workers', 'Warehouse & Logistics Staff', 'Office Assistants', 
          'Helpers & Loaders', 'Machine Operators', 'Facility Supervisors', 'Administrative Support Staff'
        ]
      }
    ]
  }
];

export const CONTACT_INFO: ContactInfo = {
  email: 'info@speedupservices.com',
  hrEmail: 'hr@speedupservices.com',
  phone: '+966 50 000 0000',
  address: 'Kingdom of Saudi Arabia',
  verified: false
};
