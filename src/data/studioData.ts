export type ProjectCategory = 'All' | 'Brands' | 'Websites' | 'Packaging';

export interface CaseStudy {
  id: string;
  title: string;
  clientType: string;
  category: Exclude<ProjectCategory, 'All'>;
  scope: string;
  year: string;
  image: string;
  imageAlt: string;
  imageContain?: boolean;
  laptopMockup?: boolean;
  accentColor: string;
  liveUrl?: string;
  summary: string;
  challenge: string;
  outcome: string;
  deliverables: string[];
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  timeline: string;
  startingPrice: string;
  accent: 'orange' | 'blue' | 'yellow';
  includes: string[];
}

export interface ClientReview {
  id: string;
  name: string;
  rating: number;
  quote: string;
  date: string;
}

export const INITIAL_REVIEWS: ClientReview[] = [
  {
    id: 'rev-sweatnheal-v2',
    name: 'Kabir Kulkarni',
    rating: 5,
    quote:
      'Naitik turned our vision into a bold, clean website that visitors trust right away. He delivered super quickly and has a great eye for detail.',
    date: 'February 2026',
  },
  {
    id: 'rev-rebelmark',
    name: 'Vikram Rao',
    rating: 5,
    quote:
      'Our website finally matches the energy of our work. It is dark, sharp, and fast on mobile, so visitors find everything they need in seconds.',
    date: 'February 2026',
  },
  {
    id: 'rev-fitnesxia',
    name: 'Arjun Mehta',
    rating: 5,
    quote:
      'The new landing page captures our exact energy. Programs, highlights, and sign-ups feel crisp, fast, and effortless on mobile.',
    date: 'March 2026',
  },
  {
    id: 'rev-kala',
    name: 'Meera Nair',
    rating: 5,
    quote:
      'From our brand mark to the launch site, everything felt thoughtful and cohesive. People constantly compliment how clean and easy it is to explore.',
    date: 'March 2026',
  },
  {
    id: 'rev-brewco',
    name: 'Devansh Kapoor',
    rating: 5,
    quote:
      'Working directly with Naitik saved us weeks of back-and-forth. He gave us a fresh visual identity and a fast mobile site that customers love using.',
    date: 'March 2026',
  },
  {
    id: 'rev-kintsugi',
    name: 'Zoya Merchant',
    rating: 5,
    quote:
      'Sharp typography, smooth motion, and zero agency fluff. Naitik nailed our brand voice on the first sprint and had the live site ready ahead of launch.',
    date: 'April 2026',
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'sweatnheal',
    title: 'SweatNHeal',
    clientType: 'Fitness & Physiotherapy',
    category: 'Websites',
    scope: 'Web Design & Development',
    year: '2026',
    image: '/src/assets/images/work_sweatnheal_website_pure.jpg',
    imageAlt: 'Dr. Siddhesh Patekar Sweat Heal Fitness Hub and Physiotherapy Centre website displayed on a MacBook Pro on a dark gym desk',
    laptopMockup: false,
    accentColor: '#E50914',
    liveUrl: 'https://sweatnheal.netlify.app/',
    summary: 'A high-impact dark-mode website for Dr. Siddhesh Patekar’s fitness hub and physiotherapy centre—bringing together personal training, rehab care, diet guidance, and monthly memberships.',
    challenge: 'Members needed one clear digital home to explore both strength training and clinical physiotherapy, compare membership tiers, and inquire seamlessly on mobile.',
    outcome: 'Shipped a bold black-and-crimson web experience with fast navigation, structured program breakdowns, and clear calls to action built for local gym and rehab visitors.',
    deliverables: ['Custom Web Design', 'Responsive Development', 'Membership & Program UI', 'Physio & Diet Showcase'],
  },
  {
    id: 'rebel-mark-tattoos',
    title: 'Rebel Mark Tattoos',
    clientType: 'Tattoo & Piercing Studio',
    category: 'Websites',
    scope: 'Web Design & Development',
    year: '2026',
    image: '/src/assets/images/work_rebelmark_website_pure.jpg',
    imageAlt: 'Rebel Mark Tattoos & Piercings website displayed on a MacBook Pro on a dark walnut tattoo studio desk',
    laptopMockup: false,
    accentColor: '#991B1B',
    liveUrl: 'https://rebelmarktattoos.netlify.app/',
    summary: 'A moody dark-mode website for Rebel Mark Tattoos & Piercings—highlighting bespoke botanicals, obsidian blackwork, dark realism, and studio booking.',
    challenge: 'The studio needed a bold digital flagship that felt as meticulous as their ink work while making portfolio browsing and consultation booking effortless on any device.',
    outcome: 'Shipped an editorial dark-and-crimson website with sharp Cinzel typography, discipline highlights, and streamlined inquiry and location CTAs.',
    deliverables: ['Custom Web Design', 'Dark-Mode UI System', 'Portfolio Showcase', 'Booking & Studio Info'],
  },
  {
    id: 'fitnesxia-gym',
    title: 'FITNESXIA Gym',
    clientType: 'Fitness & Training Studio',
    category: 'Websites',
    scope: 'Web Design & Development',
    year: '2026',
    image: '/src/assets/images/work_fitnesxia_laptop_pure_1796724716230.jpg',
    imageAlt: 'FITNESXIA Gym live website displayed on a MacBook Pro on a dark gym studio desk',
    laptopMockup: false,
    accentColor: '#FF242E',
    liveUrl: 'https://fitnesxiagym.netlify.app/',
    summary: 'A high-energy dark-mode fitness website for FITNESXIA—highlighting strength and endurance programs, trainer stats, member testimonials, and instant free-trial sign-ups.',
    challenge: 'The gym wanted a conversion-focused landing experience that highlighted expert coaching stats, structured workout programs, and a frictionless free-trial CTA.',
    outcome: 'Shipped a crisp slate-and-crimson responsive web build featuring program cards, interactive testimonial sliders, and bold mobile-ready calls to action.',
    deliverables: ['Custom Web Design', 'Responsive Development', 'Programs Showcase', 'Testimonials & Trial UI'],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'brand-identities',
    number: '01.',
    title: 'Brand Identities',
    description: 'Logos, color systems, typography, and real-world templates for cafés, shops, and start-ups ready to stand out.',
    timeline: '1 week',
    startingPrice: 'From 2,000 INR',
    accent: 'orange',
    includes: ['Logo & mark suite', 'Color & type rules', 'Packaging & print mockups', 'Ready-to-use brand book'],
  },
  {
    id: 'custom-websites',
    number: '02.',
    title: 'Custom Websites',
    description: 'Clean, fast, mobile-first websites and online storefronts built to turn curious visitors into loyal regulars.',
    timeline: '2–3 weeks',
    startingPrice: 'From 4,000 INR',
    accent: 'blue',
    includes: ['Responsive UX & UI', 'Copy structure polish', 'Fast build & launch', 'Easy self-editing handoff'],
  },
  {
    id: 'launch-sprint',
    number: '03.',
    title: 'Brand + Web Sprint',
    description: 'Everything a brave new company needs to open its doors—a fresh visual identity and matching website in one friendly sprint.',
    timeline: '4–5 weeks',
    startingPrice: 'From 6,000 INR',
    accent: 'yellow',
    includes: ['Full brand identity', '5-page launch website', 'Social & menu starter kit', '2 weeks post-launch support'],
  },
];

