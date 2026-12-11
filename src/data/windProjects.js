// Text and project list for the Wind Projects page. Edit the wording and the projects here only
// (page layout lives in components/projects/).
// SEO title / description / keywords for this page are in data/seo.js ('/wind-projects').
// Each `id` is also the photo file name in src/assets/images/wind-projects/ (id + ".webp").
// To add a project: put its photo in that folder and add one entry below; the page, the project count in the
// SEO description and the structured data all update from this list.

export const WIND_HERO = {
  title: 'Completed Wind Projects',
  text: 'A portfolio of our completed wind power projects, highlighting our involvement in wind energy development and infrastructure execution.',
  explore: 'Explore Our Projects',
  contact: 'Contact Us',
  // The banner picture is the prototype's one (solar panels at a project site). Swap src/assets/images/wind-projects/wind-hero.webp
  // for a wind-farm photo (1440 x 479 or larger) and update this text to match.
  alt: 'Rows of solar panels at a renewable energy project site in Tamil Nadu',
};

export const WIND_INTRO = {
  title: 'Our Projects',
  text: 'Trusted by valued partners who believe in our commitment to quality, reliability and excellence.',
};

export const WIND_PROJECTS = [
  { id: 'wind-01', title: '25 MW Wind Power Project', client: 'M/s. Pioneer Wind Pvt. Ltd.', location: 'Ayyanaruthu, Seliyanallur', capacity: '25 MW', period: '2014 - 17' },
  { id: 'wind-02', title: '10 MW Wind Power Project', client: 'M/s. Powerwind Ltd', location: 'Ayyanaruthu, Tuticorin Dist', capacity: '10 MW', period: '2016 - 18' },
  { id: 'wind-03', title: '50 MW Wind Power Project', client: 'M/s. ReGen Powertech Pvt.Ltd', location: 'Thennampatti, Tuticorin - dist', capacity: '50 MW', period: '2017 - 18' },
  { id: 'wind-04', title: '250 MW SECI Wind Power Project', client: 'M/s. Mythra Energy (India) Pvt.ltd', location: 'Tuticorin - Dist', capacity: '250 MW', period: '2018 - 19' },
  { id: 'wind-05', title: '250 MW SECI Wind Power Project', client: 'M/s. JSW Renew Energy Limited', location: 'Tenkasi dist', capacity: '250 MW', period: '2021 - 22' },
  { id: 'wind-06', title: '165 MW Wind Project', client: 'M/s. CSE Development (India) Private Limited (Known as Cleantech Solar)', location: 'Usilankulam - Tuticorin Dist', capacity: '165 MW', period: '2023 - 2024' },
  { id: 'wind-07', title: '50 MW Wind Power Project', client: 'M/s. Suzlon Gujarat Wind Park Limited', location: 'Ettayapuram, Suraikaipatti', capacity: '50 MW', period: '2012 - 2013' },
  { id: 'wind-08', title: '25 MW Wind Project', client: 'M/s. Pioneer Wincon Pvt. Ltd.', location: 'Ayyanaruthu, Seliyanallur', capacity: '25 MW', period: '2014 - 2017' },
  { id: 'wind-09', title: '10 MW Wind Project', client: 'M/s. Powerwind Ltd', location: 'Ayyanaruthu, Tuticorin Dist.', capacity: '10 MW', period: '2016 - 2018' },
  { id: 'wind-10', title: '50 MW Wind Project', client: 'M/s. ReGen Powertech Pvt. Ltd', location: 'Thennampatti, Tuticorin Dist.', capacity: '50 MW', period: '2017 - 2018' },
  { id: 'wind-11', title: '200 MW Wind Project (SECI)', client: 'M/s. Mythra Energy (India) Pvt. ltd.', location: 'Tuticorin Dist.', capacity: '200 MW (SECI)', period: '2018 - 2019' },
  { id: 'wind-12', title: '250 MW Wind Project (SECI)', client: 'M/s. JSW Renew Energy Limited', location: 'Sankarankoil Taluk, Tenkasi Dist.', capacity: '250 MW (SECI)', period: '2021 - 2022' },
  { id: 'wind-13', title: '120 MW Wind Project', client: 'M/s. CSE Developers (India) Pvt. Ltd. (Known as Cleantech Solar)', location: 'Usilankulam - Tuticorin Dist', capacity: '120 MW', period: '2023 - 2024' },
];
