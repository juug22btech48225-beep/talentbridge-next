// All copy is taken from the live talentbridge.co website. Nothing here is invented.

export type Company = {
  slug: string;
  name: string;
  short?: string;
  full?: string;
  cat: string;
  loc: string;
  logo: string | null;
  site: string | null;
  siteLabel?: string;
  head: string;
  desc: string;
  body: string[];
  chips: string[];
  video: string;
  poster: string;
  foot: string;
};

export const COMPANIES: Company[] = [
  {
    slug: 'biltflow', name: 'Biltflow', cat: 'Construction Intelligence', loc: 'Global Operations',
    logo: '/logos/biltflow.svg', site: 'https://biltflow.com/', siteLabel: 'Visit Biltflow',
    head: 'The AI operating system for construction.',
    desc: 'BiltFlow OS™ connects every team, document, estimate, and supplier into one intelligent agentic workflow, from site discovery to project closeout.',
    body: [
      'BiltFlow OS™ is designed to unify the fragmented construction industry. By connecting every team, document, estimate, and supplier into a single intelligent agentic workflow, we bring unprecedented transparency and control to complex projects.',
      'Operating globally, Biltflow provides commercial intelligence, data modeling, and operational oversight, orchestrating everything from site discovery to project closeout.'
    ],
    chips: ['BiltFlow OS™', 'Agentic workflow', 'Commercial intelligence', 'Data modeling', 'Operational oversight'],
    video: '/vid/singapore.mp4', poster: '/img/aerial-singapore.jpg', foot: 'Singapore'
  },
  {
    slug: 'replaice-technologies', name: 'Replaice Technologies', short: 'Replaice', cat: 'Technology and Engineering', loc: 'Bangalore',
    logo: '/logos/replaice.png', site: 'https://replaice.ai/', siteLabel: 'Visit Replaice',
    head: 'Autonomous AI agents for enterprise growth.',
    desc: 'Enterprise-grade autonomous systems: agentic CRM, ERP, HRMS and DMS solutions powered by enterprise RAG (eRAG) infrastructure.',
    body: [
      'Replaice Technologies delivers enterprise-grade autonomous systems. Our suite includes agentic CRM, ERP, HRMS, and DMS solutions powered by enterprise RAG (eRAG) infrastructure.',
      'Headquartered operationally in Bangalore with governance from Singapore, Replaice provides the AI Agent Workspace and LLM gateways that secure and scale institutional AI deployment, fully compliant with international and MAS Technology Risk Management frameworks.'
    ],
    chips: ['Agentic CRM', 'ERP', 'HRMS', 'DMS', 'eRAG', 'AI Agent Workspace', 'LLM gateway'],
    video: '/vid/bangalore.mp4', poster: '/img/aerial-bangalore.jpg', foot: 'Bangalore'
  },
  {
    slug: 'huntjobs', name: 'HuntJobs', cat: 'AI · Talent Marketplace', loc: 'Global Operations',
    logo: '/logos/huntjobs.webp', site: 'https://huntjobs.ai/', siteLabel: 'Visit HuntJobs',
    head: 'Your next opportunity, delivered in a heartbeat.',
    desc: 'An AI-powered jobs marketplace matching professionals with employers globally. Mobile apps on the App Store and Google Play.',
    body: [
      'HuntJobs is a sophisticated talent marketplace leveraging AI to match top-tier professionals with employers globally. Delivering candidates in a heartbeat, the platform significantly reduces time-to-hire while improving retention outcomes.',
      'Available on the App Store and Google Play, HuntJobs is utilized by major global companies and is a cornerstone of our human capital infrastructure.'
    ],
    chips: ['AI matching', 'App Store', 'Google Play', 'Global employers'],
    video: '/vid/hero-sunrise.mp4', poster: '/img/sg-night.jpg', foot: 'Global'
  },
  {
    slug: 'skyforge', name: 'Skyforge', full: 'Skyforge Humanoids and Robotics', cat: 'Humanoids · Robotics',
    loc: 'Singapore · Bangalore · San Francisco', logo: null, site: null,
    head: 'Humanoids for industry.',
    desc: 'Humanoid robotics and advanced operational intelligence for industrial environments, orchestrated and governed from Singapore.',
    body: [
      'Skyforge builds humanoid robotics and advanced operational intelligence specifically designed for industrial environments. We combine robust hardware engineering with proprietary AI models to automate physical tasks safely and efficiently.',
      'Operating from San Francisco and Bangalore, with strict governance and orchestration from Singapore, Skyforge represents the convergence of deep-tech talent and institutional capital.'
    ],
    chips: ['Humanoid robotics', 'Operational intelligence', 'Proprietary AI models', 'Industrial environments'],
    video: '/vid/san-francisco.mp4', poster: '/img/aerial-sf.jpg', foot: 'San Francisco'
  },
  {
    slug: 'tribe', name: 'Tribe', cat: 'Property and Lifestyle Technology', loc: 'Global Operations',
    logo: '/logos/tribe.svg', site: 'https://tribeapp.com.au/', siteLabel: 'Visit Tribe',
    head: 'The intelligent operating system for rental living.',
    desc: 'The AI-powered operating and lifestyle platform for modern rental communities, connecting leasing, residents, property teams and neighbourhood services.',
    body: [
      'Tribe brings the entire rental journey into one connected platform - from property discovery and applications to leasing, payments, maintenance, amenities and everyday resident services.',
      'Built around an AI-first operating model, Tribe connects residents, property teams and neighbourhood partners through intelligent workflows and a unified digital experience.',
      'Residents can manage their home, access building services, book amenities, raise maintenance requests and discover nearby services from one place, while property teams gain greater automation, visibility and operational control.',
      'With integrated AI assistants working across leasing, resident support and property operations, Tribe enables communities to operate more efficiently while delivering a more personalised living experience.'
    ],
    chips: ['Leasing', 'Payments', 'Maintenance', 'Amenities', 'Resident services', 'AI assistants'],
    video: '/vid/sydney.mp4', poster: '/img/aerial-sydney.jpg', foot: 'Sydney'
  }
];
export const nm = (c: Company) => c.short ?? c.name;
export const company = (slug: string) => COMPANIES.find((c) => c.slug === slug);

export type Practice = { slug: string; t: string; lead: string; p: string; more: string; cos: string[]; img: string };
export const PRACTICES: Practice[] = [
  { slug: 'investment', t: 'Investment', lead: 'Permanent Capital.', p: 'We deploy our own patient capital with complete alignment and active ownership.', more: "We invest our own capital, ensuring complete alignment with our ventures. We don't dabble. We dominate.", cos: ['biltflow', 'replaice-technologies', 'huntjobs', 'skyforge', 'tribe'], img: '/img/sg-arch.jpg' },
  { slug: 'venture-building', t: 'Venture Building', lead: 'Operational Depth.', p: 'Our 120+ team works inside every venture — forming companies, developing commercial models and scaling operating infrastructure.', more: 'We build from within, we do not advise from the sidelines.', cos: ['skyforge', 'tribe', 'huntjobs'], img: '/img/pr-venture.jpg' },
  { slug: 'technology-engineering', t: 'Technology & Engineering', lead: 'IP at the Core.', p: 'We build proprietary systems designed to compound — 39+ patents filed across our portfolio.', more: 'With 39+ patents filed across our portfolio, we develop proprietary, patent-protected technology designed to compound into long-term structural advantage.', cos: ['replaice-technologies', 'huntjobs', 'skyforge'], img: '/img/pr-tech.jpg' },
  { slug: 'construction-intelligence', t: 'Construction Intelligence', lead: 'The AI operating system for construction.', p: 'BiltFlow OS™ connects every team, document, estimate, and supplier into one intelligent agentic workflow.', more: 'From site discovery to project closeout.', cos: ['biltflow'], img: '/img/pr-construction.jpg' }
];
export const practice = (slug: string) => PRACTICES.find((p) => p.slug === slug);
export const PRACTICE_BODY = [
  'Our practice areas represent the convergence of capital, technology, and operating capability. We invest our own capital (Permanent Capital) and deploy our 120+ team worldwide (Operational Depth) to ensure the success of our ventures.',
  'With IP at the core of our strategy, we build proprietary systems designed to compound, scaling these innovations globally from our Singapore headquarters.'
];

export const PRINCIPLES = [
  { t: 'Permanent Capital', p: "We invest our own capital, ensuring complete alignment with our ventures. We don't dabble. We dominate." },
  { t: 'Operational Depth', p: 'Our 120+ team works inside every venture. We build from within, we do not advise from the sidelines — forming companies, developing commercial models and scaling operating infrastructure.' },
  { t: 'IP at the Core', p: 'With 39+ patents filed across our portfolio, we develop proprietary, patent-protected technology designed to compound into long-term structural advantage.' },
  { t: 'Global by Design', p: 'We grow our core regions through autonomous products and partner with enterprises building their own AI — consistently governed from our Singapore headquarters.' }
];
export const REGIONS = [
  { t: 'APAC', p: 'Group HQ in Singapore, scaling autonomous intelligence across South East Asia, India and Australia.' },
  { t: 'MENA', p: 'Enterprise AI deployments and strategic partnerships across the Gulf region.' },
  { t: 'UK/Europe', p: 'Capital integration and enterprise operating infrastructure for European markets.' },
  { t: 'North America', p: 'Deep-tech integration and scaling autonomous products across the Americas.' }
];
export const CITIES = [
  { n: 'Singapore', t: 'Group HQ', tz: 'Asia/Singapore', img: '/img/aerial-singapore.jpg' },
  { n: 'Sydney', t: 'Australia', tz: 'Australia/Sydney', img: '/img/aerial-sydney.jpg' },
  { n: 'Bangalore', t: 'India', tz: 'Asia/Kolkata', img: '/img/aerial-bangalore.jpg' },
  { n: 'San Francisco', t: 'USA', tz: 'America/Los_Angeles', img: '/img/aerial-sf.jpg' },
  { n: 'London', t: 'UK', tz: 'Europe/London', img: '/img/global-cities.jpg' }
];
export const STATS = [
  { n: 5, s: '', l: 'Portfolio companies' },
  { n: 120, s: '+', l: 'Team worldwide' },
  { n: 4, s: '', l: 'Operating regions' },
  { n: 39, s: '+', l: 'Patents filed' }
];
export const BADGES = ['SOC 2 Type II', 'ISO/IEC 27001', 'ISO/IEC 42001 (AI)', 'GDPR', 'Singapore PDPA', 'MAS TRM Aligned', 'ACRA Registered'];
export const VALUES = ['Conviction', 'Discipline', 'Ownership', 'Execution', 'Partnership', 'Long-term thinking'];

export const POST = {
  slug: 'institutional-ai',
  t: 'Enterprise AI and Institutional Governance',
  d: 'How rigorous MAS and ACRA frameworks accelerate our global AI deployment.',
  year: '2024',
  body: [
    'Enterprise AI does not fail on capability. It fails on trust. Boards, regulators, and enterprise counterparties do not ask whether a system is intelligent — they ask whether it is governed. This is where Singapore gives Talentbridge a structural advantage.',
    'Operating within the MAS technology risk framework and as an ACRA-registered institution, every platform we build is designed for institutional scrutiny from day one: auditable decision trails, controlled model deployment, and data governance aligned with PDPA and GDPR. Governance is not a constraint on our velocity — it is the reason enterprises deploy our systems at all.',
    'As autonomous systems move from pilots to production across construction, talent, and robotics, the companies that win will be those whose intelligence is matched by their accountability. We build both, from Singapore, for the world.'
  ]
};

export const SITE = {
  name: 'Talentbridge',
  email: 'hello@talentbridge.co',
  address: 'Level 8, 2 Venture Drive, Singapore 608526',
  linkedin: 'https://linkedin.com/',
  legal: 'Talentbridge PTE Ltd',
  url: 'https://www.talentbridge.co'
};

export const NAV = [
  { href: '/work', label: 'Work' },
  { href: '/practices', label: 'What we do' },
  { href: '/about', label: 'About' },
  { href: '/regions', label: 'Global presence' },
  { href: '/insights', label: 'Insights' },
  { href: '/careers', label: 'Careers' },
  { href: '/contact', label: 'Contact' }
];
