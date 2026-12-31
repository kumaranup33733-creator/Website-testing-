export type ServiceCategory = 'Websites' | 'CRM Software' | 'Mobile Apps';

export interface ProofMetric {
  value: string;
  label: string;
  detail: string;
}

export interface ServiceItem {
  id: string;
  index: string;
  category: ServiceCategory | 'Support';
  title: string;
  summary: string;
  deliverables: string[];
  typicalTimeline: string;
  image?: string;
  imageAlt?: string;
  span: 'wide' | 'normal';
}

export interface CaseStudy {
  id: string;
  category: ServiceCategory;
  client: string;
  industry: string;
  year: string;
  title: string;
  headlineMetric: string;
  metricContext: string;
  summary: string;
  challenge: string;
  solution: string;
  deliverables: string[];
  timeline: string;
  image: string;
  imageAlt: string;
  quote: {
    text: string;
    author: string;
    role: string;
    organization: string;
  };
}

export type DealStage = 'Lead' | 'Qualified' | 'Proposal' | 'Won';

export interface CrmDeal {
  id: string;
  company: string;
  contact: string;
  service: ServiceCategory;
  value: number;
  stage: DealStage;
  nextStep: string;
  updated: string;
}

export interface ProcessStep {
  index: string;
  title: string;
  duration: string;
  description: string;
  output: string;
}

export const IMAGES = {
  hero: '/src/assets/images/hero_proco_studio_1798698824735.jpg',
  webDev: '/src/assets/images/service_web_dev_1798698827613.jpg',
  crmSoftware: '/src/assets/images/service_crm_software_1798698827171.jpg',
  mobileApp: '/src/assets/images/service_mobile_app_1798698825872.jpg',
  caseLogistics: '/src/assets/images/case_logistics_crm_1798698828830.jpg',
} as const;

export const PROOF_METRICS: ProofMetric[] = [
  {
    value: '120+',
    label: 'Delivered Projects',
    detail: 'Websites, CRMs, and apps shipped since 2019',
  },
  {
    value: '98%',
    label: 'On-Time Launch Rate',
    detail: 'Milestone-tracked sprints with weekly demos',
  },
  {
    value: '38%',
    label: 'Avg. Lead Conversion Lift',
    detail: 'Measured 6 months post-CRM & web rollout',
  },
  {
    value: '4–12 wk',
    label: 'Delivery Window',
    detail: 'From initial scoping call to production launch',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'website-development',
    index: '01.',
    category: 'Websites',
    title: 'Website Development',
    summary:
      'Fast, mobile-ready corporate websites, e-commerce stores, and custom web applications designed to convert visitors into qualified inquiries.',
    deliverables: [
      'Custom responsive design & UI engineering',
      'CMS setup so your team updates copy freely',
      'Technical SEO, structured data & speed tuning',
      'Lead capture forms wired directly to your CRM',
    ],
    typicalTimeline: '4–8 weeks',
    image: IMAGES.webDev,
    imageAlt: 'Laptop showing a crisp editorial website layout on a pale limestone desk',
    span: 'wide',
  },
  {
    id: 'crm-software',
    index: '02.',
    category: 'CRM Software',
    title: 'CRM & Business Software',
    summary:
      'Purpose-built CRM systems, sales pipelines, client portals, and workflow tools that replace brittle spreadsheets and keep every rep aligned.',
    deliverables: [
      'Custom lead pipelines & deal tracking',
      'Automated follow-ups, quotes & invoicing',
      'Role-based access & team activity logs',
      'Real-time revenue & conversion dashboards',
    ],
    typicalTimeline: '6–12 weeks',
    image: IMAGES.crmSoftware,
    imageAlt: 'Desktop monitor displaying a clean structured CRM sales pipeline interface',
    span: 'normal',
  },
  {
    id: 'mobile-app-development',
    index: '03.',
    category: 'Mobile Apps',
    title: 'Mobile App Development',
    summary:
      'Native-quality iOS and Android apps built for customer bookings, on-site field teams, loyalty programs, and live operational sync.',
    deliverables: [
      'iOS & Android cross-platform builds',
      'Offline-capable field technician workflows',
      'Push notifications, maps & secure payments',
      'App Store & Google Play release management',
    ],
    typicalTimeline: '8–14 weeks',
    image: IMAGES.mobileApp,
    imageAlt: 'Two modern matte-slate smartphones showing clean scheduling and client management app screens',
    span: 'wide',
  },
  {
    id: 'integration-support',
    index: '04.',
    category: 'Support',
    title: 'Integrations & Ongoing Care',
    summary:
      'Connect your new website, CRM, and mobile app to accounting, payment, WhatsApp, and email tools with dependable post-launch maintenance.',
    deliverables: [
      'Payment gateways, ERP & accounting APIs',
      'Data migration from legacy spreadsheets',
      'Security patches & cloud uptime care',
      'Dedicated monthly feature iteration hours',
    ],
    typicalTimeline: 'Ongoing retainer',
    span: 'normal',
  },
];

export const INITIAL_CRM_DEALS: CrmDeal[] = [
  {
    id: 'd-101',
    company: 'Northgate Freight Systems',
    contact: 'David Mercer',
    service: 'CRM Software',
    value: 34000,
    stage: 'Proposal',
    nextStep: 'Review dispatch automation scope',
    updated: '2 hrs ago',
  },
  {
    id: 'd-102',
    company: 'Alder & Pine Builders',
    contact: 'Hannah Patel',
    service: 'Websites',
    value: 16500,
    stage: 'Qualified',
    nextStep: 'Confirm CMS & gallery wireframe',
    updated: 'Today',
  },
  {
    id: 'd-103',
    company: 'Redwood Home Care',
    contact: 'Marcus Chen',
    service: 'Mobile Apps',
    value: 42000,
    stage: 'Proposal',
    nextStep: 'Walk through offline visit log demo',
    updated: 'Yesterday',
  },
  {
    id: 'd-104',
    company: 'Kestrel Industrial Supply',
    contact: 'Claire Novak',
    service: 'CRM Software',
    value: 28500,
    stage: 'Won',
    nextStep: 'Data import scheduled for Monday',
    updated: 'Jan 12',
  },
  {
    id: 'd-105',
    company: 'Bayside Dental Group',
    contact: 'Dr. Omar Farooq',
    service: 'Websites',
    value: 12000,
    stage: 'Lead',
    nextStep: 'Discovery call at 2:00 PM',
    updated: 'Jan 14',
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'northline-logistics-crm',
    category: 'CRM Software',
    client: 'Northline Regional Logistics',
    industry: 'Freight & Supply Chain',
    year: '2026',
    title: 'Replacing 14 spreadsheets with a unified sales & dispatch CRM',
    headlineMetric: '14 hrs/week saved',
    metricContext: 'Per sales representative across 28 regional staff',
    summary:
      'Northline tracked commercial freight quotes across disconnected spreadsheets and email threads. Proco built a custom CRM connecting inbound quote forms directly to dispatch workflows and automated invoicing.',
    challenge:
      'Sales reps spent nearly two hours every morning manually reconciling quote requests, carrier pricing sheets, and follow-up dates. Managers had no live visibility into pipeline value or stalled accounts.',
    solution:
      'We engineered a browser-based CRM with role-based views for sales, dispatch, and finance. Leads from the website enter directly into a staged pipeline with automated rate calculations, reminder tasks, and one-click invoice sync.',
    deliverables: [
      'Custom CRM web application',
      'Automated quote-to-invoice pipeline',
      'Legacy spreadsheet data migration (42,000 rows)',
      'Accounting API integration',
    ],
    timeline: '10 weeks',
    image: IMAGES.caseLogistics,
    imageAlt: 'Operations and sales team collaborating around a workflow chart display in a glass-walled office',
    quote: {
      text: 'Before Proco, we were guessing which quotes were close to signing. Now every account, call note, and dispatch milestone sits in one calm workspace and our reps close noticeably faster.',
      author: 'Priya Subramanian',
      role: 'VP of Operations',
      organization: 'Northline Regional Logistics',
    },
  },
  {
    id: 'harborview-interiors-web',
    category: 'Websites',
    client: 'Harborview Architectural Millwork',
    industry: 'Commercial Construction',
    year: '2025',
    title: 'High-speed commercial website & interactive quote funnel',
    headlineMetric: '+142% inbound leads',
    metricContext: 'Qualified project inquiries within 6 months of launch',
    summary:
      'A complete rebuild of Harborview’s outdated brochure site into a fast, structured project archive with a guided commercial RFQ form wired straight into their sales team.',
    challenge:
      'Their legacy site loaded slowly on mobile, buried project specifications inside heavy PDFs, and generated vague contact emails that required multiple back-and-forth calls just to qualify.',
    solution:
      'Proco designed a clean editorial showcase with instant category filtering, lightweight photography delivery, and a structured quote estimator that collects scope, square footage, and target dates before a call is booked.',
    deliverables: [
      'Responsive corporate website',
      'Filterable project portfolio & spec library',
      'Self-managed CMS for marketing team',
      'CRM-connected RFQ form',
    ],
    timeline: '6 weeks',
    image: IMAGES.webDev,
    imageAlt: 'Silver laptop displaying a structured architectural website layout on a stone desk',
    quote: {
      text: 'Architects actually find our past work in seconds now, and the inquiries arriving in our inbox already include timelines and budget ranges.',
      author: 'Martin Lindholm',
      role: 'Managing Partner',
      organization: 'Harborview Architectural Millwork',
    },
  },
  {
    id: 'crestridge-field-app',
    category: 'Mobile Apps',
    client: 'Crestridge Facility Services',
    industry: 'Property Maintenance',
    year: '2026',
    title: 'Offline-first mobile scheduling & client sign-off app',
    headlineMetric: '4.8 / 5 rating',
    metricContext: 'Across 18,400 completed field service visits',
    summary:
      'A cross-platform iOS and Android app enabling 95 field technicians to view daily routes, capture before-and-after photos without cell service, and collect digital client sign-offs.',
    challenge:
      'Paper work orders were lost or delayed by days, causing slow billing cycles and missed follow-up visits at large commercial basements with weak mobile coverage.',
    solution:
      'We delivered an offline-first mobile app synchronized with an office dispatch dashboard. Technicians log parts used, upload photos that sync automatically when back online, and send instant completion PDFs to property managers.',
    deliverables: [
      'iOS & Android mobile application',
      'Offline sync engine & photo queue',
      'Digital signature & automated job report',
      'Web dispatch portal for coordinators',
    ],
    timeline: '12 weeks',
    image: IMAGES.mobileApp,
    imageAlt: 'Two matte-slate smartphones showing clean field scheduling and client list mobile screens',
    quote: {
      text: 'Our billing cycle dropped from nineteen days to forty-eight hours because technicians finish their job notes right at the door.',
      author: 'Rachel Kowalski',
      role: 'Director of Field Service',
      organization: 'Crestridge Facility Services',
    },
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    index: '01.',
    title: 'Discovery & Scope',
    duration: 'Week 1',
    description:
      'We map your business workflow, sales stages, user journeys, and existing tools before writing a single line of code.',
    output: 'Fixed scope & milestone plan',
  },
  {
    index: '02.',
    title: 'Design & Prototype',
    duration: 'Weeks 2–3',
    description:
      'You review interactive wireframes and clean interface designs for every screen so approvals happen early and clearly.',
    output: 'Clickable UI prototype',
  },
  {
    index: '03.',
    title: 'Build & QA Testing',
    duration: 'Weeks 4–9',
    description:
      'Our engineers ship weekly working previews, test across devices and real data loads, and refine integrations with your team.',
    output: 'Staged production release',
  },
  {
    index: '04.',
    title: 'Launch & Support',
    duration: 'Go-live + ongoing',
    description:
      'We deploy to your cloud or app stores, train your staff, transfer full code ownership, and remain on hand for updates.',
    output: 'Live software & training docs',
  },
];

export interface EstimatorConfig {
  service: 'Website Development' | 'CRM Software' | 'Mobile App' | 'Full Digital Suite';
  complexity: 'Standard' | 'Custom' | 'Enterprise';
  timeline: 'Standard' | 'Accelerated';
}

export const SERVICE_BASE_ESTIMATES: Record<
  EstimatorConfig['service'],
  { min: number; max: number; weeks: [number, number] }
> = {
  'Website Development': { min: 4500, max: 9000, weeks: [4, 6] },
  'CRM Software': { min: 9500, max: 18000, weeks: [6, 10] },
  'Mobile App': { min: 14000, max: 26000, weeks: [8, 12] },
  'Full Digital Suite': { min: 24000, max: 42000, weeks: [12, 16] },
};

export function calculateEstimate(config: EstimatorConfig) {
  const base = SERVICE_BASE_ESTIMATES[config.service];
  const complexityMultiplier =
    config.complexity === 'Standard' ? 1 : config.complexity === 'Custom' ? 1.45 : 2.1;
  const speedMultiplier = config.timeline === 'Accelerated' ? 1.2 : 1;

  const min = Math.round((base.min * complexityMultiplier * speedMultiplier) / 500) * 500;
  const max = Math.round((base.max * complexityMultiplier * speedMultiplier) / 500) * 500;

  const minWeeks =
    config.timeline === 'Accelerated'
      ? Math.max(3, Math.round(base.weeks[0] * 0.75))
      : base.weeks[0] + (config.complexity === 'Enterprise' ? 4 : config.complexity === 'Custom' ? 2 : 0);
  const maxWeeks =
    config.timeline === 'Accelerated'
      ? Math.max(4, Math.round(base.weeks[1] * 0.75))
      : base.weeks[1] + (config.complexity === 'Enterprise' ? 6 : config.complexity === 'Custom' ? 2 : 0);

  return { min, max, weeksRange: `${minWeeks}–${maxWeeks} weeks` };
}

export function formatCurrency(amount: number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}
