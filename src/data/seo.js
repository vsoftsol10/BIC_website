// import { businessServices } from './businessServices.js';
// import { CAREER_JOBS } from './careers.js';
// import { SOLAR_PROJECTS } from './solarProjects.js';
// import { WIND_PROJECTS } from './windProjects.js';
// import { BUSINESS_PAGES_COLLAGE as BUSINESS_PAGES } from './businessPagesCollage.js';
// import { LEGAL_UPDATED_ISO } from './legal.js';

// // ============================================================================
// //  ALL SEO TEXT LIVES HERE. Edit titles / descriptions / keywords in this file only.
// //  Rules of thumb:  title <= 60 characters, description 110-160 characters,
// //  5-10 keywords per page (the first one is the main phrase for that page).
// // ============================================================================

// export const SITE = {
//   name: 'Barani Group',
//   legalName: 'Barani Infratech & Construction (BIC)',
//   // Set your real domain in .env.production:  VITE_SITE_URL=https://www.yourdomain.com
//   url: (import.meta.env && import.meta.env.VITE_SITE_URL) || 'https://www.example.com',
//   lang: 'en-IN',
//   locale: 'en_IN',
//   ogImage: '/og-image.jpg', // 1200x630, in /public
//   ogImageSize: [1200, 630],
//   logo: '/logo.png', // in /public
//   phone: '+91 95669 41338',
//   email: 'baraniinfratech@gmail.com',
//   address: {
//     street: '#1-7/7, Main Road, J.J Nagar',
//     locality: 'Kayathar',
//     district: 'Thoothukudi',
//     region: 'Tamil Nadu',
//     postalCode: '628952',
//     country: 'IN',
//   },
//   geo: { region: 'IN-TN', placename: 'Kayathar, Thoothukudi, Tamil Nadu' },
//   // Add real profile links when the client gives them, e.g. 'https://www.linkedin.com/company/...'
//   sameAs: [],
// };

// const common = ['Barani Group', 'BIC Barani Infratech & Construction'];

// // path -> SEO entry.  `name` is the page name used in breadcrumbs. `service: true` adds Service schema.
// export const ROUTES = {
//   '/': {
//     name: 'Home',
//     title: 'Barani Group | Solar, Wind & Infrastructure EPC, Tamil Nadu',
//     description:
//       'Barani Group (BIC) delivers utility-scale solar, wind and hybrid projects with land, transmission, civil works, O&M and security, from Kayathar, Tamil Nadu.',
//     // Google ignores the keywords tag, so keep it short (5-10). The rest of the wording is already in the page text.
//     keywords: [
//       'solar EPC company Tamil Nadu',
//       'wind EPC Tamil Nadu',
//       'renewable energy EPC India',
//       'utility scale solar projects',
//       'hybrid solar wind projects',
//       'transmission line and substation contractor',
//       'solar O&M services',
//       'Barani Group',
//     ],
//   },
//   '/about': {
//     name: 'About Us',
//     title: 'About Barani Group | Renewable Energy & Infrastructure',
//     description:
//       'Barani Group brings land development, renewable energy, electrical infrastructure, civil works and operations together under one accountable team.',
//     keywords: [
//       'about Barani Group',
//       'renewable energy company Tamil Nadu',
//       'infrastructure company Thoothukudi',
//       'integrated EPC partner',
//       ...common,
//     ],
//   },
//   '/founder': {
//     name: 'Founder & Leadership',
//     title: 'Founder & Leadership | Barani Group',
//     description:
//       "Meet the founder and leadership team behind Barani Group's solar, wind and infrastructure projects.",
//     keywords: ['Barani Group founder', 'Barani Group leadership', 'renewable energy leadership team', ...common],
//   },
//   '/solution': {
//     name: 'Solution',
//     title: 'Energy & Infrastructure Solutions | Barani Group',
//     description:
//       'From land and power evacuation to EPC delivery and long-term O&M, find the Barani Group solution for your solar, wind or infrastructure project.',
//     keywords: [
//       'renewable energy solutions',
//       'solar EPC and O&M services',
//       'rooftop solar for factories',
//       'solar IPP Tamil Nadu',
//       'land for solar and wind projects',
//       'land promotion and title verification',
//       'grid connectivity and power evacuation',
//       'transmission line and substation works',
//       'integrated renewable energy partner',
//       'Barani Group',
//     ],
//     // The four "I need ..." paths on the page. Becomes an ItemList in the page's structured data (JSON-LD),
//     // so search engines can see which services this page leads to. `path` must be a real route.
//     itemList: {
//       name: 'Barani Group solutions by goal',
//       items: [
//         { name: 'Land and project development for landowners', path: '/business/land' },
//         { name: 'Rooftop solar for factories and businesses', path: '/business/rooftop' },
//         { name: 'Solar EPC and O&M for plant developers and owners', path: '/business/solar-epc' },
//         { name: 'Transmission lines, substations and civil works for grid connection', path: '/business/transmission' },
//       ],
//     },
//   },
//   '/business': {
//     name: 'Business',
//     title: 'Our Business Divisions | Barani Group',
//     description:
//       "Explore Barani Group's businesses: land development, wind and solar EPC, hybrid and rooftop solar, transmission and civil works, O&M and security.",
//     keywords: [
//       'solar and wind EPC',
//       'land development renewable energy',
//       'transmission and civil works',
//       'operations and maintenance',
//       'security services',
//       ...common,
//     ],
//   },
//   '/business/land': {
//     name: 'Land & Project Development',
//     title: 'Land & Project Development for Solar and Wind',
//     description:
//       'Land identification, aggregation, legal documentation and statutory liaison for solar, wind and hybrid projects in Tamil Nadu, from Barani Group.',
//     // Main phrase first, then each service people search for. "Project development" is the menu name under B Square.
//     keywords: [
//       'land and project development',
//       'land aggregation for solar projects',
//       'land for wind farm Tamil Nadu',
//       'land acquisition renewable energy',
//       'land identification and feasibility',
//       'patta chitta and EC documentation',
//       'land due diligence and sale deed',
//       'statutory approvals and liaison',
//       'right of way transmission corridor',
//       'project development B Square',
//     ],
//     service: true,
//     // Becomes the Service's offer catalog in the structured data (taken from the page's feature titles).
//     offers: BUSINESS_PAGES.land.features.map((f) => f.title),
//   },
//   '/business/wind': {
//     name: 'Wind EPC',
//     title: 'Wind Energy EPC in Tamil Nadu | Barani Group',
//     description:
//       'Wind farm EPC from foundations, roads and electrical balance of plant to power evacuation and commissioning, delivered by one accountable team.',
//     keywords: [
//       'wind EPC Tamil Nadu',
//       'wind farm balance of plant',
//       'wind turbine foundation',
//       'civil and electrical BoP',
//       'wind power evacuation',
//       'wind energy contractor',
//     ],
//     service: true,
//   },
//   '/business/solar-epc': {
//     name: 'Solar EPC',
//     title: 'Solar EPC Company in Tamil Nadu | Barani Group',
//     description:
//       'Solar EPC services in Tamil Nadu: engineering and design, procurement, civil and electrical works, power evacuation and commissioning, from Barani Group.',
//     // Main phrase first, then each service people search for. "B Square" is the group company whose menu also opens this page.
//     keywords: [
//       'solar EPC company Tamil Nadu',
//       'solar EPC services',
//       'utility scale solar plant construction',
//       'solar plant engineering and design',
//       'solar procurement and supply',
//       'solar civil and structural works',
//       'solar electrical installation',
//       '33kV power evacuation solar',
//       'solar pooling substation',
//       'turnkey solar EPC',
//       'B Square solar energy',
//     ],
//     service: true,
//     // Becomes the Service's offer catalog in the structured data (taken from the page's feature titles).
//     offers: BUSINESS_PAGES['solar-epc'].features.map((f) => f.title),
//   },
//   '/business/hybrid': {
//     name: 'Hybrid Renewable Energy',
//     title: 'Hybrid Renewable Energy Solutions | Solar-Wind & BESS',
//     description:
//       'Solar-wind hybrid and battery storage (BESS) projects: development, integration, electrical and transmission infrastructure and EPC execution by Barani Group.',
//     // Main phrase first, then each service people search for. "Renewable energy solutions" is the menu name under B Square.
//     keywords: [
//       'hybrid renewable energy solutions',
//       'solar wind hybrid power plant',
//       'solar wind hybrid projects Tamil Nadu',
//       'hybrid project development',
//       'battery energy storage systems BESS',
//       'BESS projects India',
//       'solar wind integration',
//       'pooling substation and transmission',
//       'hybrid EPC project execution',
//       'renewable energy solutions B Square',
//     ],
//     service: true,
//     // Becomes the Service's offer catalog in the structured data (taken from the page's feature titles).
//     offers: BUSINESS_PAGES.hybrid.features.map((f) => f.title),
//   },
//   '/business/rooftop': {
//     name: 'Rooftop Solar',
//     title: 'Industrial & Residential Rooftop Solar | Barani Group',
//     description:
//       'Rooftop solar for factories and homes in Tamil Nadu: feasibility, design, installation, grid connection, net metering support and maintenance from B Square.',
//     // Main phrase first, then what factory owners and home owners search for. "B Square" is the group company whose menu lists this page.
//     keywords: [
//       'rooftop solar Tamil Nadu',
//       'industrial rooftop solar',
//       'residential rooftop solar',
//       'commercial rooftop solar',
//       'rooftop solar for factories',
//       'home solar installation',
//       '1 kW 2 kW 3 kW rooftop solar',
//       'net metering rooftop solar',
//       'hybrid and battery solar systems',
//       'captive solar plant',
//       'rooftop solar maintenance',
//       'B Square rooftop solar',
//     ],
//     service: true,
//     // Becomes the Service's offer catalog in the structured data (the five industrial services plus the residential offer).
//     offers: [...BUSINESS_PAGES.rooftop.industrial.cards.map((c) => c.title), BUSINESS_PAGES.rooftop.residential.title],
//   },
//   '/business/transmission': {
//     name: 'Transmission & Civil Works',
//     title: 'Transmission Lines, Substations & Civil Works',
//     description:
//       'Transmission lines, substations, switchyards, control rooms, roads, culverts and foundations delivered together for reliable power evacuation.',
//     keywords: [
//       'transmission line contractor',
//       'EHV substation construction',
//       'switchyard construction',
//       'power evacuation',
//       'civil works contractor Tamil Nadu',
//       'roads culverts and foundations',
//     ],
//     service: true,
//   },
//   '/business/om': {
//     name: 'Operations & Maintenance',
//     title: 'Solar & Wind O&M Services | Barani Group',
//     description:
//       'Operations and maintenance, performance monitoring and skilled manpower to keep solar and wind plants running safely after commissioning.',
//     keywords: [
//       'solar O&M services',
//       'wind farm maintenance',
//       'power plant operations and maintenance',
//       'performance monitoring',
//       'skilled manpower for power plants',
//     ],
//     service: true,
//   },
//   '/business/security': {
//     name: 'Security Services',
//     title: 'Industrial & Plant Security Services | Barani Group',
//     description:
//       'Trained security guards, access control and 24x7 site monitoring for solar, wind and industrial plants in Tamil Nadu, from Barani Security Services.',
//     // Main phrase first, then each service people search for. BSS = Barani Security Services (menu name).
//     keywords: [
//       'security services Tamil Nadu',
//       'industrial security services',
//       'solar plant security',
//       'wind farm security',
//       'facility protection services',
//       'security guards Tamil Nadu',
//       'security manpower deployment',
//       'site security management',
//       'access control and visitor management',
//       'renewable energy project security',
//       'Barani Security Services',
//     ],
//     service: true,
//     // Becomes the Service's offer catalog in the structured data (taken from the page's feature titles).
//     offers: BUSINESS_PAGES.security.features.map((f) => f.title),
//   },
//   '/contact': {
//     name: 'Contact',
//     title: 'Contact Barani Group | Solar & Wind Project Enquiry',
//     description:
//       'Contact Barani Group in Kayathar, Thoothukudi for solar, wind and infrastructure project enquiries. Call +91 95669 41338 or send an enquiry.',
//     keywords: [
//       'contact Barani Group',
//       'solar EPC enquiry',
//       'renewable energy project enquiry',
//       'Kayathar Thoothukudi',
//       'wind and infrastructure project enquiry',
//       'Barani Group phone and email',
//       'baraniinfratech',
//     ],
//   },
//   '/career': {
//     name: 'Career',
//     title: 'Careers at Barani Group | Solar Jobs & Internships',
//     description:
//       'Join Barani Group for solar, wind and infrastructure jobs and internships in Tamil Nadu. Learn on live projects and apply for site engineer roles in Chennai and Kayathar.',
//     // Main phrase first, then what job seekers actually type into Google.
//     keywords: [
//       'Barani Group careers',
//       'solar jobs Tamil Nadu',
//       'renewable energy jobs Chennai',
//       'solar site engineer jobs',
//       'electrical site engineer jobs',
//       'civil site engineer jobs',
//       'engineering internship Tamil Nadu',
//       'solar internship Chennai',
//       'wind energy jobs Thoothukudi',
//       'jobs in Kayathar',
//     ],
//     // Becomes a CollectionPage plus one JobPosting per opening in the page's structured data, so Google can show
//     // the roles in job search. The openings themselves live in data/careers.js.
//     jobs: CAREER_JOBS.items,
//   },
//   '/blog': {
//     name: 'Blogs',
//     title: 'How Solar Energy Works & Its Benefits | Barani Group',
//     description:
//       'Learn how solar energy works, from PV cells and inverters to usable AC power, and how solar cuts energy costs and builds a sustainable future.',
//     // Main phrase first, then the questions people actually type into Google.
//     keywords: [
//       'solar energy blog',
//       'how does solar energy work',
//       'benefits of solar energy',
//       'solar panels PV cells and inverter',
//       'clean and renewable energy',
//       'reduce electricity bill with solar',
//       'solar power for businesses and industries',
//       'solar energy Tamil Nadu',
//       'Barani Group',
//     ],
//     // Becomes a BlogPosting (+ Blog) in the page's structured data, so Google can show it as an article.
//     // Update `dateModified` whenever the article text changes.
//     article: {
//       headline: 'Harness the Power of the Sun for a Brighter Future',
//       section: 'Solar Energy',
//       datePublished: '2026-12-09',
//       dateModified: '2026-12-09',
//       about: { name: 'Solar energy', sameAs: 'https://en.wikipedia.org/wiki/Solar_energy' },
//     },
//   },
//   '/solar-projects': {
//     name: 'Solar Projects',
//     title: 'Solar Projects Portfolio | Utility-Scale Plants',
//     description: `See ${SOLAR_PROJECTS.length} completed solar power projects from 5 MW to 250 MW across Thoothukudi and Tamil Nadu, delivered by Barani Group for leading developers.`,
//     // Main phrase first, then the project sizes and client names people search for.
//     keywords: [
//       'solar projects portfolio',
//       'completed solar projects Tamil Nadu',
//       'utility scale solar projects Thoothukudi',
//       '250 MW SECI solar project',
//       '150 MW solar project Tuticorin',
//       '100 MW NLC solar project',
//       'solar EPC projects Tamil Nadu',
//       'MW solar power plants',
//       'Barani Group solar projects',
//     ],
//     // Becomes a CollectionPage with an ItemList of every project in the page's structured data.
//     // The projects themselves live in data/solarProjects.js.
//     projects: { name: 'Solar projects delivered by Barani Group', kind: 'solar power', items: SOLAR_PROJECTS },
//   },
//   '/wind-projects': {
//     name: 'Wind Projects',
//     title: 'Wind Projects Portfolio | Barani Group',
//     description: `See ${WIND_PROJECTS.length} completed wind power projects from 10 MW to 250 MW in Thoothukudi and Tenkasi, delivered by Barani Group for leading wind developers.`,
//     // Main phrase first, then the project sizes, places and client types people search for.
//     keywords: [
//       'wind projects portfolio',
//       'completed wind projects Tamil Nadu',
//       'wind farm projects Thoothukudi',
//       '250 MW SECI wind project',
//       '200 MW SECI wind power project',
//       'wind power projects Tenkasi',
//       'wind EPC projects Tamil Nadu',
//       'wind energy infrastructure execution',
//       'Barani Group wind projects',
//     ],
//     // Becomes a CollectionPage with an ItemList of every project in the page's structured data.
//     // The projects themselves live in data/windProjects.js.
//     projects: { name: 'Wind projects delivered by Barani Group', kind: 'wind power', items: WIND_PROJECTS },
//   },
//   '/privacy': {
//     name: 'Privacy Policy',
//     title: 'Privacy Policy | Barani Group (BIC & B Square)',
//     description:
//       'Read how Barani Infratech & Construction (BIC) and the Barani Group collect, use and protect your personal data from enquiries, careers and this website.',
//     keywords: [
//       'Barani Group privacy policy',
//       'Barani Infratech & Construction privacy policy',
//       'BIC privacy policy',
//       'data protection policy renewable energy EPC',
//       'personal information enquiry form privacy',
//       'DPDP Act 2023 compliance India',
//     ],
//     legal: { type: 'privacy', dateModified: LEGAL_UPDATED_ISO },
//   },
//   '/terms': {
//     name: 'Terms & Conditions',
//     title: 'Terms & Conditions | Barani Group (BIC & B Square)',
//     description:
//       'Terms of use for the Barani Group website: use of content, enquiries, services under written agreements, careers, intellectual property and governing law.',
//     keywords: [
//       'Barani Group terms and conditions',
//       'Barani Infratech & Construction terms of use',
//       'BIC website terms',
//       'website terms of use renewable energy company',
//       'solar and wind EPC enquiry terms',
//     ],
//     legal: { type: 'terms', dateModified: LEGAL_UPDATED_ISO },
//   },
// };

// export const NOT_FOUND = {
//   name: 'Page not found',
//   title: 'Page not found | Barani Group',
//   description: "Sorry, we couldn't find that page. Head back to the Barani Group home page.",
//   keywords: [],
//   noindex: true,
// };

// // Keep ROUTES in step with the business pages defined in businessServices.js
// businessServices.forEach((s) => {
//   if (!ROUTES[`/business/${s.slug}`]) {
//     // eslint-disable-next-line no-console
//     console.warn(`[seo] no SEO entry for /business/${s.slug}`);
//   }
// });

// export function normalizePath(pathname) {
//   const p = (pathname || '/').split('?')[0].split('#')[0];
//   return p.length > 1 ? p.replace(/\/+$/, '') : '/';
// }

// export function getSeo(pathname) {
//   const path = normalizePath(pathname);
//   return ROUTES[path] ? { path, ...ROUTES[path] } : { path, ...NOT_FOUND };
// }

import { businessServices } from './businessServices.js';
import { CAREER_JOBS } from './careers.js';
import { SOLAR_PROJECTS } from './solarProjects.js';
import { WIND_PROJECTS } from './windProjects.js';
import { BUSINESS_PAGES_COLLAGE } from './businessPagesCollage.js';
import { LEGAL_UPDATED_ISO } from './legal.js';
// The `offers` lists below read page titles from the collage data file (businessPagesCollage.js), which has
// `features` for land, solar-epc, hybrid and security and the rooftop cards. data/businessPages.js (the other
// design) has a different shape, so it is not used here.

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
      'Land identification, aggregation, legal documentation and statutory liaison for solar, wind and hybrid projects in Tamil Nadu, from Barani Group.',
    // Main phrase first, then each service people search for. "Project development" is the menu name under B Square.
    keywords: [
      'land and project development',
      'land aggregation for solar projects',
      'land for wind farm Tamil Nadu',
      'land acquisition renewable energy',
      'land identification and feasibility',
      'patta chitta and EC documentation',
      'land due diligence and sale deed',
      'statutory approvals and liaison',
      'right of way transmission corridor',
      'project development B Square',
    ],
    service: true,
    // Becomes the Service's offer catalog in the structured data (taken from the page's feature titles).
    offers: BUSINESS_PAGES_COLLAGE.land.features.map((f) => f.title),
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
      'Solar EPC services in Tamil Nadu: engineering and design, procurement, civil and electrical works, power evacuation and commissioning, from Barani Group.',
    // Main phrase first, then each service people search for. "B Square" is the group company whose menu also opens this page.
    keywords: [
      'solar EPC company Tamil Nadu',
      'solar EPC services',
      'utility scale solar plant construction',
      'solar plant engineering and design',
      'solar procurement and supply',
      'solar civil and structural works',
      'solar electrical installation',
      '33kV power evacuation solar',
      'solar pooling substation',
      'turnkey solar EPC',
      'B Square solar energy',
    ],
    service: true,
    // Becomes the Service's offer catalog in the structured data (taken from the page's feature titles).
    offers: BUSINESS_PAGES_COLLAGE['solar-epc'].features.map((f) => f.title),
  },
  '/business/hybrid': {
    name: 'Hybrid Renewable Energy',
    title: 'Hybrid Renewable Energy Solutions | Solar-Wind & BESS',
    description:
      'Solar-wind hybrid and battery storage (BESS) projects: development, integration, electrical and transmission infrastructure and EPC execution by Barani Group.',
    // Main phrase first, then each service people search for. "Renewable energy solutions" is the menu name under B Square.
    keywords: [
      'hybrid renewable energy solutions',
      'solar wind hybrid power plant',
      'solar wind hybrid projects Tamil Nadu',
      'hybrid project development',
      'battery energy storage systems BESS',
      'BESS projects India',
      'solar wind integration',
      'pooling substation and transmission',
      'hybrid EPC project execution',
      'renewable energy solutions B Square',
    ],
    service: true,
    // Becomes the Service's offer catalog in the structured data (taken from the page's feature titles).
    offers: BUSINESS_PAGES_COLLAGE.hybrid.features.map((f) => f.title),
  },
  '/business/rooftop': {
    name: 'Rooftop Solar',
    title: 'Industrial & Residential Rooftop Solar | Barani Group',
    description:
      'Rooftop solar for factories and homes in Tamil Nadu: feasibility, design, installation, grid connection, net metering support and maintenance from B Square.',
    // Main phrase first, then what factory owners and home owners search for. "B Square" is the group company whose menu lists this page.
    keywords: [
      'rooftop solar Tamil Nadu',
      'industrial rooftop solar',
      'residential rooftop solar',
      'commercial rooftop solar',
      'rooftop solar for factories',
      'home solar installation',
      '1 kW 2 kW 3 kW rooftop solar',
      'net metering rooftop solar',
      'hybrid and battery solar systems',
      'captive solar plant',
      'rooftop solar maintenance',
      'B Square rooftop solar',
    ],
    service: true,
    // Becomes the Service's offer catalog in the structured data (the five industrial services plus the residential offer).
    offers: [...BUSINESS_PAGES_COLLAGE.rooftop.industrial.cards.map((c) => c.title), BUSINESS_PAGES_COLLAGE.rooftop.residential.title],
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
      'Trained security guards, access control and 24x7 site monitoring for solar, wind and industrial plants in Tamil Nadu, from Barani Security Services.',
    // Main phrase first, then each service people search for. BSS = Barani Security Services (menu name).
    keywords: [
      'security services Tamil Nadu',
      'industrial security services',
      'solar plant security',
      'wind farm security',
      'facility protection services',
      'security guards Tamil Nadu',
      'security manpower deployment',
      'site security management',
      'access control and visitor management',
      'renewable energy project security',
      'Barani Security Services',
    ],
    service: true,
    // Becomes the Service's offer catalog in the structured data (taken from the page's feature titles).
    offers: BUSINESS_PAGES_COLLAGE.security.features.map((f) => f.title),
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
    title: 'Privacy Policy | Barani Group (BIC & B Square)',
    description:
      'Read how Barani Infratech & Construction (BIC) and the Barani Group collect, use and protect your personal data from enquiries, careers and this website.',
    keywords: [
      'Barani Group privacy policy',
      'Barani Infratech & Construction privacy policy',
      'BIC privacy policy',
      'data protection policy renewable energy EPC',
      'personal information enquiry form privacy',
      'DPDP Act 2023 compliance India',
    ],
    legal: { type: 'privacy', dateModified: LEGAL_UPDATED_ISO },
  },
  '/terms': {
    name: 'Terms & Conditions',
    title: 'Terms & Conditions | Barani Group (BIC & B Square)',
    description:
      'Terms of use for the Barani Group website: use of content, enquiries, services under written agreements, careers, intellectual property and governing law.',
    keywords: [
      'Barani Group terms and conditions',
      'Barani Infratech & Construction terms of use',
      'BIC website terms',
      'website terms of use renewable energy company',
      'solar and wind EPC enquiry terms',
    ],
    legal: { type: 'terms', dateModified: LEGAL_UPDATED_ISO },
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