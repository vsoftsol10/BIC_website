// Text and project list for the Solar Projects page. Edit the wording and the projects here only
// (page layout lives in components/projects/).
// SEO title / description / keywords for this page are in data/seo.js ('/solar-projects').
// Each `id` is also the photo file name in src/assets/images/solar-projects/ (id + ".webp").
// To add a project: put its photo in that folder and add one entry below; the page, the project count in the
// SEO description and the structured data all update from this list.

export const SOLAR_HERO = {
  title: 'Projects Delivered Across Renewable Energy',
  text: 'Solar, wind, hybrid and rooftop plants built and run by the Barani Group of companies.',
  explore: 'Explore Our Projects',
  contact: 'Contact Us',
  alt: 'Drone view of rows of solar panels on a utility-scale solar plant in Tamil Nadu',
};

export const SOLAR_INTRO = {
  title: 'Our Projects',
  text: 'A portfolio of our completed solar power projects, demonstrating our experience in large-scale solar development and execution.',
};

// capacity: MW as a number (shown as "{capacity} MW"), `capacityNote` adds text after it.
export const SOLAR_PROJECTS = [
  { id: 'solar-01', title: '5MW Solar Project', client: 'M/s. Lanco Amarkantak Power Ltd.', location: 'Ettayapuram, Suraikaipatti', capacity: '5MW', period: '2013 - 13' },
  { id: 'solar-02', title: '100 MW NLC Solar Project', client: 'M/s. Siemens Gamesa', location: 'Seliyanallur, Tuticorin - dist', capacity: '100 MW', period: '2017 - 18' },
  { id: 'solar-03', title: '100 MW Solar Power Project', client: 'M/s. Rays Power Infra Pvt. Ltd.', location: 'Onamakulam, Tuticorin - dist', capacity: '100 MW', period: '2019 - 20' },
  { id: 'solar-04', title: '25 MW Solar Power Project', client: 'M/s. Daily Fresh Fruits India Pvt. Ltd.', location: 'Onamakulam, Tuticorin - dist; Kangarakottai, Virudhunagar dist', capacity: '25 MW', period: '2019-20 & 2020 - 21' },
  { id: 'solar-05', title: '19 MW Solar Power Project', client: 'M/s. Fourth Partner Energy Pvt. Ltd.', location: 'Vijayappuri, Tuticorin dist', capacity: '19 MW', period: '2021 - 22' },
  { id: 'solar-06', title: '150 MW SECI Solar Power Project', client: 'M/s. GRT Jewellers (India) Pvt. Ltd.', location: 'Ettayapuram, Tuticorin Dist', capacity: '150 MW', period: '2021 - 22' },
  { id: 'solar-07', title: '250 MW SECI Project (Solar)', client: 'M/s. Suzlon Gujarat Wind Park Ltd.', location: 'Ottapidaram, Tuticorin - Dist', capacity: '250 MW', period: '2016 - 18' },
  { id: 'solar-08', title: '30 MW (Solar)', client: 'M/s. Suzlon Gujarat Wind Park Ltd.', location: 'Kothali, Tuticorin Dist', capacity: '30 MW', period: '2023 - 2024' },
  { id: 'solar-09', title: '150 MW (Solar)', client: 'M/s. CSE Development (India) Private Limited (Known as Cleantech Solar)', location: 'Kalappaipatti, Tuticorin Dist', capacity: '150 MW', period: '2024 - 2025' },
  { id: 'solar-10', title: '30 MW Solar Project (250 MW - SECI)', client: 'M/s. Suzlon Gujarat Wind Park Ltd.', location: 'Ottapidaram, Tuticorin Dist.', capacity: '30 MW (250 MW - SECI)', period: '2016 - 2018' },
  { id: 'solar-11', title: '100 MW Solar Project (NLC)', client: 'M/s. Siemens Gamesa Renewable Energy Pvt. Ltd.', location: 'Seliyanallur, Tuticorin Dist.', capacity: '100 MW (NLC)', period: '2017 - 2018' },
  { id: 'solar-12', title: '100 MW Solar Project', client: 'M/s. Rays Power Infra Pvt. Ltd.', location: 'Onamakulam, Tuticorin Dist.', capacity: '100 MW', period: '2019 - 2020' },
  { id: 'solar-13', title: '25 MW Solar Project', client: 'M/s. Daily Fresh Fruits India Pvt. Ltd.', location: 'Onamakulam, Tuticorin Dist. & Kangarakottai, Virudhunagar Dist.', capacity: '25 MW', period: '2019-20 & 2020 - 2021' },
  { id: 'solar-14', title: '19 MW Solar Project', client: 'M/s. Fourth Partner Energy Pvt. Ltd.', location: 'Vijayappuri, Tuticorin Dist.', capacity: '19 MW', period: '2021 - 2022' },
  { id: 'solar-15', title: '150 MW Solar Project (SECI)', client: 'M/s. GRT Jewellers (India) Pvt. Ltd.', location: 'Ettayapuram, Tuticorin Dist', capacity: '150 MW (SECI)', period: '2021 - 2022' },
  { id: 'solar-16', title: '30 MW Solar Project', client: 'M/s. Suzlon Gujarat Wind Park Ltd.', location: 'Kothali, Tuticorin Dist.', capacity: '30 MW', period: '2023 - 2024' },
  { id: 'solar-17', title: '150 MW Solar Project', client: 'M/s. CSE Developers (India) Pvt. Ltd. (Known as Cleantech Solar)', location: 'Kalappaipatti, Tuticorin Dist.', capacity: '150 MW', period: '2024 - 2025' },
];
