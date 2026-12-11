import { businessServices } from './businessServices.js';
import { CAREER_JOBS } from './careers.js';
import { SOLAR_PROJECTS } from './solarProjects.js';
import { WIND_PROJECTS } from './windProjects.js';

// ============================================================================
//  ALL SEO TEXT LIVES HERE. Edit titles / descriptions / keywords in this file only.
//  Rules of thumb:  title <= 60 characters, description 110-160 characters,
//  5-10 keywords per page (the first one is the main phrase for that page).
// ============================================================================

export const SITE = {
  name: 'Barani Group',
  legalName: 'Barani Infratech & Construction (BIC)',
  // Set your real domain in .env.production:  VITE_SITE_URL=https://www.yourdomain.com
  url: (import.meta.env && import.meta.env.VITE_SITE_URL) || 'https://www.example.com',
  lang: 'en-IN',
  locale: 'en_IN',
  ogImage: '/og-image.jpg', // 1200x630, in /public
  ogImageSize: [1200, 630],
  logo: '/logo.png', // in /public
  phone: '+91 95669 41338',
  email: 'baraniinfratech@gmail.com',
  address: {
    street: '#1-7/7, Main Road, J.J Nagar',
    locality: 'Kayathar',
    district: 'Thoothukudi',
    region: 'Tamil Nadu',
    postalCode: '628952',
    country: 'IN',
  },
  geo: { region: 'IN-TN', placename: 'Kayathar, Thoothukudi, Tamil Nadu' },
  // Add real profile links when the client gives them, e.g. 'https://www.linkedin.com/company/...'
  sameAs: [],
};

const common = ['Barani Group', 'BIC Barani Infratech & Construction'];

// path -> SEO entry.  `name` is the page name used in breadcrumbs. `service: true` adds Service schema.
export const ROUTES = {
  '/': {
    name: 'Home',
    title: 'Barani Group | Solar, Wind & Infrastructure EPC, Tamil Nadu',
    description:
      'Barani Group (BIC) delivers utility-scale solar, wind and hybrid projects with land, transmission, civil works, O&M and security, from Kayathar, Tamil Nadu.',
    // Google ignores the keywords tag, so keep it short (5-10). The rest of the wording is already in the page text.
    keywords: [
      'solar EPC company Tamil Nadu',
      'wind EPC Tamil Nadu',
      'renewable energy EPC India',
      'utility scale solar projects',
      'hybrid solar wind projects',
      'transmission line and substation contractor',
      'solar O&M services',
      'Barani Group',
    ],
  },
  '/about': {
    name: 'About Us',
    title: 'About Barani Group | Renewable Energy & Infrastructure',
    description:
      'Barani Group brings land development, renewable energy, electrical infrastructure, civil works and operations together under one accountable team.',
    keywords: [
      'about Barani Group',
      'renewable energy company Tamil Nadu',
      'infrastructure company Thoothukudi',
      'integrated EPC partner',
      ...common,
    ],
  },
  '/founder': {
    name: 'Founder & Leadership',
    title: 'Founder & Leadership | Barani Group',
    description:
      "Meet the founder and leadership team behind Barani Group's solar, wind and infrastructure projects.",
    keywords: ['Barani Group founder', 'Barani Group leadership', 'renewable energy leadership team', ...common],
  },
  '/solution': {
    name: 'Solution',
    title: 'Energy & Infrastructure Solutions | Barani Group',
    description:
      'From land and power evacuation to EPC delivery and long-term O&M, find the Barani Group solution for your solar, wind or infrastructure project.',
    keywords: [
      'renewable energy solutions',
      'solar EPC and O&M services',
      'rooftop solar for factories',
      'solar IPP Tamil Nadu',
      'land for solar and wind projects',
      'land promotion and title verification',
      'grid connectivity and power evacuation',
      'transmission line and substation works',
      'integrated renewable energy partner',
      'Barani Group',
    ],
    // The four "I need ..." paths on the page. Becomes an ItemList in the page's structured data (JSON-LD),
    // so search engines can see which services this page leads to. `path` must be a real route.
    itemList: {
      name: 'Barani Group solutions by goal',
      items: [
        { name: 'Land and project development for landowners', path: '/business/land' },
        { name: 'Rooftop solar for factories and businesses', path: '/business/rooftop' },
        { name: 'Solar EPC and O&M for plant developers and owners', path: '/business/solar-epc' },
        { name: 'Transmission lines, substations and civil works for grid connection', path: '/business/transmission' },
      ],
    },
  },
  '/business': {
    name: 'Business',
    title: 'Our Business Divisions | Barani Group',
    description:
      "Explore Barani Group's businesses: land development, wind and solar EPC, hybrid and rooftop solar, transmission and civil works, O&M and security.",
    keywords: [
      'solar and wind EPC',
      'land development renewable energy',
      'transmission and civil works',
      'operations and maintenance',
      'security services',
      ...common,
    ],
  },
  '/business/land': {
    name: 'Land & Project Development',
    title: 'Land & Project Development for Solar and Wind',
    description:
      'Land identification, title verification, statutory approvals and feasibility for solar and wind projects, with support for landowners, from Barani Group.',
    keywords: [
      'land development for solar projects',
      'land for wind farm Tamil Nadu',
      'land sourcing renewable energy',
      'solar land lease',
      'project development and feasibility',
      'statutory approvals',
    ],
    service: true,
  },
  '/business/wind': {
    name: 'Wind EPC',
    title: 'Wind Energy EPC in Tamil Nadu | Barani Group',
    description:
      'Wind farm EPC from foundations, roads and electrical balance of plant to power evacuation and commissioning, delivered by one accountable team.',
    keywords: [
      'wind EPC Tamil Nadu',
      'wind farm balance of plant',
      'wind turbine foundation',
      'civil and electrical BoP',
      'wind power evacuation',
      'wind energy contractor',
    ],
    service: true,
  },
  '/business/solar-epc': {
    name: 'Solar EPC',
    title: 'Solar EPC Company in Tamil Nadu | Barani Group',
    description:
      'Utility-scale solar EPC covering design, procurement, civil and electrical works, grid connection and commissioning, with O&M support after handover.',
    keywords: [
      'solar EPC company Tamil Nadu',
      'utility scale solar plant',
      'ground mounted solar EPC',
      'solar power plant construction',
      'solar substation and evacuation',
      'turnkey solar EPC',
    ],
    service: true,
  },
  '/business/hybrid': {
    name: 'Hybrid Renewable Energy',
    title: 'Solar-Wind Hybrid & Battery Storage Projects',
    description:
      'Hybrid renewable plants that combine solar and wind with battery storage on shared infrastructure, planned and built by Barani Group.',
    keywords: [
      'solar wind hybrid power plant',
      'hybrid renewable energy India',
      'battery energy storage',
      'BESS projects',
      'shared evacuation infrastructure',
    ],
    service: true,
  },
  '/business/rooftop': {
    name: 'Rooftop Solar',
    title: 'Rooftop Solar for Industries & Businesses',
    description:
      'Rooftop solar plants for factories and commercial buildings: site survey, design, installation, commissioning and maintenance by Barani Group.',
    keywords: [
      'rooftop solar Tamil Nadu',
      'industrial rooftop solar',
      'commercial rooftop solar',
      'captive solar plant',
      'C&I solar',
      'rooftop solar EPC',
    ],
    service: true,
  },
  '/business/transmission': {
    name: 'Transmission & Civil Works',
    title: 'Transmission Lines, Substations & Civil Works',
    description:
      'Transmission lines, substations, switchyards, control rooms, roads, culverts and foundations delivered together for reliable power evacuation.',
    keywords: [
      'transmission line contractor',
      'EHV substation construction',
      'switchyard construction',
      'power evacuation',
      'civil works contractor Tamil Nadu',
      'roads culverts and foundations',
    ],
    service: true,
  },
  '/business/om': {
    name: 'Operations & Maintenance',
    title: 'Solar & Wind O&M Services | Barani Group',
    description:
      'Operations and maintenance, performance monitoring and skilled manpower to keep solar and wind plants running safely after commissioning.',
    keywords: [
      'solar O&M services',
      'wind farm maintenance',
      'power plant operations and maintenance',
      'performance monitoring',
      'skilled manpower for power plants',
    ],
    service: true,
  },
  '/business/security': {
    name: 'Security Services',
    title: 'Industrial & Plant Security Services | Barani Group',
    description:
      'Round-the-clock site security for solar, wind and industrial plants, with trained guards and facility protection from Barani Group.',
    keywords: [
      'industrial security services',
      'solar plant security',
      'wind farm security',
      'facility protection',
      'security guards Tamil Nadu',
    ],
    service: true,
  },
  '/contact': {
    name: 'Contact',
    title: 'Contact Barani Group | Solar & Wind Project Enquiry',
    description:
      'Contact Barani Group in Kayathar, Thoothukudi for solar, wind and infrastructure project enquiries. Call +91 95669 41338 or send an enquiry.',
    keywords: [
      'contact Barani Group',
      'solar EPC enquiry',
      'renewable energy project enquiry',
      'Kayathar Thoothukudi',
      'wind and infrastructure project enquiry',
      'Barani Group phone and email',
      'baraniinfratech',
    ],
  },
  '/career': {
    name: 'Career',
    title: 'Careers at Barani Group | Solar Jobs & Internships',
    description:
      'Join Barani Group for solar, wind and infrastructure jobs and internships in Tamil Nadu. Learn on live projects and apply for site engineer roles in Chennai and Kayathar.',
    // Main phrase first, then what job seekers actually type into Google.
    keywords: [
      'Barani Group careers',
      'solar jobs Tamil Nadu',
      'renewable energy jobs Chennai',
      'solar site engineer jobs',
      'electrical site engineer jobs',
      'civil site engineer jobs',
      'engineering internship Tamil Nadu',
      'solar internship Chennai',
      'wind energy jobs Thoothukudi',
      'jobs in Kayathar',
    ],
    // Becomes a CollectionPage plus one JobPosting per opening in the page's structured data, so Google can show
    // the roles in job search. The openings themselves live in data/careers.js.
    jobs: CAREER_JOBS.items,
  },
  '/blog': {
    name: 'Blogs',
    title: 'How Solar Energy Works & Its Benefits | Barani Group',
    description:
      'Learn how solar energy works, from PV cells and inverters to usable AC power, and how solar cuts energy costs and builds a sustainable future.',
    // Main phrase first, then the questions people actually type into Google.
    keywords: [
      'solar energy blog',
      'how does solar energy work',
      'benefits of solar energy',
      'solar panels PV cells and inverter',
      'clean and renewable energy',
      'reduce electricity bill with solar',
      'solar power for businesses and industries',
      'solar energy Tamil Nadu',
      'Barani Group',
    ],
    // Becomes a BlogPosting (+ Blog) in the page's structured data, so Google can show it as an article.
    // Update `dateModified` whenever the article text changes.
    article: {
      headline: 'Harness the Power of the Sun for a Brighter Future',
      section: 'Solar Energy',
      datePublished: '2026-12-09',
      dateModified: '2026-12-09',
      about: { name: 'Solar energy', sameAs: 'https://en.wikipedia.org/wiki/Solar_energy' },
    },
  },
  '/solar-projects': {
    name: 'Solar Projects',
    title: 'Solar Projects Portfolio | Utility-Scale Plants',
    description: `See ${SOLAR_PROJECTS.length} completed solar power projects from 5 MW to 250 MW across Thoothukudi and Tamil Nadu, delivered by Barani Group for leading developers.`,
    // Main phrase first, then the project sizes and client names people search for.
    keywords: [
      'solar projects portfolio',
      'completed solar projects Tamil Nadu',
      'utility scale solar projects Thoothukudi',
      '250 MW SECI solar project',
      '150 MW solar project Tuticorin',
      '100 MW NLC solar project',
      'solar EPC projects Tamil Nadu',
      'MW solar power plants',
      'Barani Group solar projects',
    ],
    // Becomes a CollectionPage with an ItemList of every project in the page's structured data.
    // The projects themselves live in data/solarProjects.js.
    projects: { name: 'Solar projects delivered by Barani Group', kind: 'solar power', items: SOLAR_PROJECTS },
  },
  '/wind-projects': {
    name: 'Wind Projects',
    title: 'Wind Projects Portfolio | Barani Group',
    description: `See ${WIND_PROJECTS.length} completed wind power projects from 10 MW to 250 MW in Thoothukudi and Tenkasi, delivered by Barani Group for leading wind developers.`,
    // Main phrase first, then the project sizes, places and client types people search for.
    keywords: [
      'wind projects portfolio',
      'completed wind projects Tamil Nadu',
      'wind farm projects Thoothukudi',
      '250 MW SECI wind project',
      '200 MW SECI wind power project',
      'wind power projects Tenkasi',
      'wind EPC projects Tamil Nadu',
      'wind energy infrastructure execution',
      'Barani Group wind projects',
    ],
    // Becomes a CollectionPage with an ItemList of every project in the page's structured data.
    // The projects themselves live in data/windProjects.js.
    projects: { name: 'Wind projects delivered by Barani Group', kind: 'wind power', items: WIND_PROJECTS },
  },
  '/privacy': {
    name: 'Privacy Policy',
    title: 'Privacy Policy | Barani Group',
    description: 'How Barani Group collects, uses and protects the information you share through this website.',
    keywords: [],
  },
  '/terms': {
    name: 'Terms & Conditions',
    title: 'Terms & Conditions | Barani Group',
    description: 'The terms and conditions for using the Barani Group website, its content, enquiry forms and services.',
    keywords: [],
  },
};

export const NOT_FOUND = {
  name: 'Page not found',
  title: 'Page not found | Barani Group',
  description: "Sorry, we couldn't find that page. Head back to the Barani Group home page.",
  keywords: [],
  noindex: true,
};

// Keep ROUTES in step with the business pages defined in businessServices.js
businessServices.forEach((s) => {
  if (!ROUTES[`/business/${s.slug}`]) {
    // eslint-disable-next-line no-console
    console.warn(`[seo] no SEO entry for /business/${s.slug}`);
  }
});

export function normalizePath(pathname) {
  const p = (pathname || '/').split('?')[0].split('#')[0];
  return p.length > 1 ? p.replace(/\/+$/, '') : '/';
}

export function getSeo(pathname) {
  const path = normalizePath(pathname);
  return ROUTES[path] ? { path, ...ROUTES[path] } : { path, ...NOT_FOUND };
}