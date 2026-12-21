export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  featured?: boolean;
}

export interface PlacementSite {
  id: string;
  website: string;
  niche: string;
  category: 'Tech & SaaS' | 'Business & Marketing' | 'Lifestyle & Home' | 'Entertainment & Media';
  da: number;
  dr: number;
  estTraffic: string;
  trafficValue: number;
  notes: string;
  turnaround: string;
  price: string;
  status: 'Available';
}

export interface ProcessStep {
  number: string;
  title: string;
  summary: string;
  detail: string;
}

export interface WhyChoosePoint {
  index: string;
  title: string;
  description: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  role: string;
  company: string;
  outcome: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const AGENCY_CONTACT = {
  brandName: 'RankPulse Outreach',
  founder: 'Sikandar Ali',
  founderRole: 'Founder & CEO',
  founderSpecialty: 'SEO & Outreach Specialist',
  since: 'January 2021',
  // Paste your preferred founder portrait URL below to update the Founder & CEO image
  founderImageUrl: '/founder-portrait.jpg',
  founderCardFallbackUrl: '/founder-card.jpg',
  email: 'inboxreachmarketing@gmail.com',
  whatsappDisplay: '03123480192',
  whatsappCopyValue: '03123480192',
  whatsappHref: 'https://wa.me/923123480192',
};

export const FOUNDER_PROFILE = {
  label: 'FOUNDER & CEO',
  name: 'Sikandar Ali',
  bannerTitle: 'Founder & CEO',
  bannerSubtitle: 'Guest Posting • Blogger Outreach • Off-Page SEO • Link Building Expert',
  bio: 'Sikandar Ali is the Founder and Lead SEO Specialist at RankPulse Outreach, specializing in manual guest posting, blogger outreach, and high-authority link building since January 2021. He helps global brands scale organic search traffic with pre-vetted placements.',
  topStats: [
    { value: '150+', label: 'HAPPY CLIENTS' },
    { value: '500+', label: 'CAMPAIGNS COMPLETED' },
    { value: '35', label: 'ACTIVE PROJECTS' },
    { value: '98%', label: 'SUCCESS RATE' },
  ],
  progress: {
    label: 'This Month Progress',
    summary: '28 / 35 Completed',
    percent: 80,
  },
  bottomStats: [
    { value: '300+', label: 'Guest Posts Published' },
    { value: '120+', label: 'Outreach Campaigns' },
    { value: '90+', label: 'Off-Page SEO Projects' },
  ],
};

export const TRUST_MARKERS = [
  'White-Hat Outreach',
  'Real Traffic Sites',
  'Fast Turnaround',
  'Dedicated Support',
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'guest-posting',
    index: '01',
    title: 'Guest Posting',
    subtitle: 'Editorial Articles & Natural Context',
    description:
      'Contextual articles placed on relevant websites with natural anchor text and real readership. Written to editorial standards so every placement passes publisher review and drives referral authority.',
    deliverables: [
      'Original 800–1,200+ word industry-relevant article included',
      '100% manual outreach to vetted site editors and owners',
      'Natural in-content do-follow backlink with safe anchor profile',
      'Pre-approval site list before any content goes live',
    ],
    featured: true,
  },
  {
    id: 'niche-edits',
    index: '02',
    title: 'Niche Edits (Link Insertions)',
    subtitle: 'Aged & Indexed Authority Pages',
    description:
      'Relevant backlinks added to existing, indexed articles that already attract search traffic. Ideal for accelerating page-level authority on commercial and informational target URLs.',
    deliverables: [
      'Placement inside aged, Google-indexed editorial posts',
      'Verified organic search traffic and clean backlink profile',
      'Contextual paragraph adjustment for seamless editorial fit',
      'Permanent link verification and live URL reporting',
    ],
  },
  {
    id: 'digital-pr',
    index: '03',
    title: 'Digital PR & Editorial Mentions',
    subtitle: 'Brand Citations & Authority Press',
    description:
      'Brand mentions and authority placements across industry and media publications. Designed to strengthen E-E-A-T trust signals, branded search demand, and high-authority link velocity.',
    deliverables: [
      'Targeted media pitching across UK, US, and global publications',
      'Founder quotes, brand spotlights, and editorial inclusions',
      'Clean white-label deliverables ready for agency client reports',
      'Custom campaign pacing tailored to your link roadmap',
    ],
  },
];

export const SAMPLE_PLACEMENTS: PlacementSite[] = [
  {
    id: 'hogfurniture',
    website: 'HOG Furniture • /blogs',
    niche: 'Lifestyle & Home',
    category: 'Lifestyle & Home',
    da: 42,
    dr: 38,
    estTraffic: '12,000/mo*',
    trafficValue: 12000,
    notes: 'Home Decor • Do-Follow',
    turnaround: '3–5 Days',
    price: 'Custom',
    status: 'Available',
  },
  {
    id: 'instrumentalfx',
    website: 'instrumentalfx.co',
    niche: 'Entertainment & Media',
    category: 'Entertainment & Media',
    da: 49,
    dr: 45,
    estTraffic: '35,000/mo*',
    trafficValue: 35000,
    notes: 'Music & Tech • Real Traffic',
    turnaround: '3–5 Days',
    price: 'Custom',
    status: 'Available',
  },
  {
    id: 'vibromedia',
    website: 'vibromedia.com',
    niche: 'Business & Marketing',
    category: 'Business & Marketing',
    da: 53,
    dr: 48,
    estTraffic: '22,000/mo*',
    trafficValue: 22000,
    notes: 'Digital Media • Indexed',
    turnaround: '2–5 Days',
    price: 'Custom',
    status: 'Available',
  },
  {
    id: 'nerdbot',
    website: 'nerdbot.com',
    niche: 'Entertainment & Tech',
    category: 'Entertainment & Media',
    da: 64,
    dr: 68,
    estTraffic: '115,000/mo',
    trafficValue: 115000,
    notes: 'High-Traffic Media · Do-Follow',
    turnaround: '3–7 Days',
    price: 'Custom',
    status: 'Available',
  },
  {
    id: 'programminginsider',
    website: 'programminginsider.com',
    niche: 'Entertainment & Business',
    category: 'Entertainment & Media',
    da: 69,
    dr: 73,
    estTraffic: '185,000/mo',
    trafficValue: 185000,
    notes: 'Google News · Authority PR',
    turnaround: '3–5 Days',
    price: 'Custom',
    status: 'Available',
  },
  {
    id: 'dutable',
    website: 'dutable.com',
    niche: 'Tech & SaaS',
    category: 'Tech & SaaS',
    da: 48,
    dr: 46,
    estTraffic: '14,200/mo',
    trafficValue: 14200,
    notes: 'SaaS & Guides · Do-Follow',
    turnaround: '2–5 Days',
    price: 'Custom',
    status: 'Available',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: 'Step 01',
    title: 'Share Goals & Targets',
    summary: 'Share Requirements',
    detail:
      'Tell us your target URL, preferred anchor text, niche, and budget. We review your current backlink profile and recommend safe, relevant link targets.',
  },
  {
    number: 'Step 02',
    title: 'Manual Outreach & Vetting',
    summary: 'Outreach & Approval',
    detail:
      'We pitch relevant sites, verify live organic traffic and domain metrics, and share curated publisher options for your approval before publishing.',
  },
  {
    number: 'Step 03',
    title: 'Publish & Live Link Report',
    summary: 'Live Link Delivery',
    detail:
      'Once published, you receive the live URL, anchor verification, and complete placement details—formatted cleanly for in-house teams or agency clients.',
  },
];

export const WHY_CHOOSE_POINTS: WhyChoosePoint[] = [
  {
    index: '01',
    title: 'Direct Publisher Relationships',
    description:
      'Built through consistent outreach since January 2021, our direct editor contacts cut out middlemen markup and speed up editorial approvals.',
  },
  {
    index: '02',
    title: 'Strict Quality & Traffic Filtering',
    description:
      'Every domain is screened for genuine organic search traffic, clean outbound link ratios, and real editorial standards—never PBNs or recycled link farms.',
  },
  {
    index: '03',
    title: 'Transparent Pre-Approval & Reporting',
    description:
      'You inspect and approve candidate sites before placement, and receive clean live-URL sheets with metrics, turnaround timestamps, and anchor tracking.',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'rev-1',
    quote:
      'RankPulse Outreach simplified our monthly agency link fulfillment. Every UK and US domain Sikandar pitched had verifiable organic traffic, and our SaaS client moved from position 14 to top 4 across three commercial keywords within 90 days.',
    name: 'Marcus Bennett',
    role: 'Head of Organic Search',
    company: 'Northgate Digital, Manchester',
    outcome: '+68% organic clicks across 3 SaaS money pages in 90 days',
  },
  {
    id: 'rev-2',
    quote:
      'We needed clean editorial niche edits without inflated agency markups or spammy networks. The pre-approval workflow let our team sign off on every URL beforehand, and turnaround averaged four business days.',
    name: 'Elena Rostova',
    role: 'Growth Marketing Lead',
    company: 'Veridian Cloud Systems',
    outcome: '18 vetted editorial placements delivered over 4 months',
  },
  {
    id: 'rev-3',
    quote:
      'Working directly with Sikandar since 2023 has saved our content team hours of cold outreach every week. Communication on WhatsApp and email is direct, transparent, and consistent on deadlines.',
    name: 'Tariq Mahmood',
    role: 'Founder & SEO Consultant',
    company: 'PeakScale Media',
    outcome: 'White-label reporting across 11 active client campaigns',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'indexing',
    question: 'Are placements guaranteed to be Google-indexed?',
    answer:
      'Yes. We strictly prioritize real websites with active Google indexing and existing organic search visibility. For niche edits, links are inserted into articles that are already indexed and receiving traffic. For new guest posts, we verify indexation and share live tracking updates after publication.',
  },
  {
    id: 'turnaround',
    question: 'What is the typical turnaround time for a placement?',
    answer:
      'Most guest posts and niche edits go live within 2 to 5 business days after you approve the target domain and content draft. Higher-tier digital PR and major editorial magazines typically take 3 to 7 business days depending on the publication editorial calendar.',
  },
  {
    id: 'niches',
    question: 'Which niches do you accept and which are restricted?',
    answer:
      'We work across SaaS, B2B tech, business, marketing, finance, lifestyle, home improvement, health/wellness, e-commerce, and entertainment. We follow white-hat publisher guidelines and do not accept adult, gambling, casino, payday loans, or illegal pharmaceutical verticals.',
  },
  {
    id: 'approval',
    question: 'Do I get to review and approve websites before paying or publishing?',
    answer:
      'Always. Before any article is drafted or submitted, we share a curated shortlist matching your niche, DA/DR targets, organic traffic floor, and budget. Nothing is published without your explicit sign-off.',
  },
  {
    id: 'agencies',
    question: 'Do you offer bulk or white-label pricing for SEO agencies?',
    answer:
      'Yes. Agencies and SEO consultants ordering monthly link packages receive wholesale rates, clean unbranded Google Sheet deliverables, and dedicated communication directly with Sikandar Ali via email or WhatsApp.',
  },
];
