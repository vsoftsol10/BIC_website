// Text for the Founder & Leadership page. Edit the wording here only (layout lives in components/founder/).
// SEO title / description / keywords for this page are in data/seo.js ('/founder').

export const FOUNDER_HERO = {
  title: 'Two Leaders. One Vision. One Growing Group',
  // The UI breaks the paragraph into these exact lines (one string per line).
  lines: [
    'Solar, wind, hybrid and rooftop plants built and run by the',
    'Barani Group of companies.',
  ],
  primaryCta: { label: 'Explore Our Projects', to: '/solar-projects' },
  secondaryCta: { label: 'Contact Us', to: '/contact' },
  alt: 'Rows of solar panels in a large solar farm',
};

// "Meet Our Founder": the two founders, one below the other, in the UI's order.
// `photoRight: true` puts the photo on the right and the text on the left (as in the UI for the second founder).
// Each paragraph is split into the UI's exact lines (one string per line).
export const FOUNDER_MEET = {
  title: 'Meet Our Founder',
  people: [
    {
      key: 'subha',
      // the UI has a wider gap between "Subha" and "Subramanian" (a non-breaking space + a space)
      name: 'Dr. V. Subha\u00A0 Subramanian',
      qualification: 'MBA, M.Phil., Ph.D.',
      role: 'Managing Director',
      photoRight: false,
      lines: [
        'Dr. V. Subha Subramanian Is A Director Of B Square Renewable Energy Pvt.',
        'Ltd., Barani Security Services And Ecotwist Renewable Energy Pvt. Ltd. She',
        'Holds A Ph.D. From Manonmaniam Sundaranar University, Specialising In',
        'Solar Energy Adoption, Implementation Barriers And Renewable Energy',
        'Sustainability.',
        'With Expertise In Business Administration, Finance, Green Finance And',
        'Energy Economics, She Brings Valuable Academic And Research Insights',
        "To The Group's Strategic Development. She Has Authored Seven Research",
        'Publications, Including Four Scopus-Indexed Papers, Contributing To The',
        'Advancement Of Solar Energy And Sustainable Business Practices.',
      ],
      alt: 'Dr. V. Subha Subramanian, Director of B Square Renewable Energy, seated in an office chair',
    },
    {
      key: 'subramanian',
      name: 'Mr. S. Subramanian',
      qualification: 'MBA, M.Phil., LL.B.',
      role: 'Managing Director',
      photoRight: true,
      lines: [
        'Mr. S. Subramanian Is An Experienced Business Leader With Over 15 Years',
        'Of Expertise In Renewable Energy, Power Infrastructure, Engineering,',
        'Construction And Real Estate. Since 2016, He Has Led Multiple Business',
        'Entities Under The Barani Group, Driving Strategic Development, Business',
        'Expansion And Operational Growth.',
        'His Expertise Includes Solar And Wind Project Development, EPC',
        'Execution, Transmission Infrastructure, Land Acquisition And End-To-End',
        'Project Management. With Strong Leadership And Technical Knowledge,',
        "He Continues To Drive The Group's Commitment To Quality, Operational",
        'Excellence And Sustainable Infrastructure Development.',
      ],
      alt: 'Mr. S. Subramanian, Managing Director of Barani Group, seated beside a wooden door',
    },
  ],
};

// "Our Business Network": four company cards.
// `ui` holds the exact spacing the UI uses for each card on desktop (in UI pixels, screenshot = 1158px wide):
//   h = card height, imgTop = space above the picture, imgH = picture height,
//   titleTop = space between the picture and the title, descGap = space between title and description,
//   titleAlign = 'center' for one-line titles, 'left' for two-line titles (as in the UI).
// titleLines / descLines are the UI's exact lines (one string per line).
export const FOUNDER_NETWORK = {
  title: 'Our Business Network',
  items: [
    {
      key: 'infratech',
      titleLines: ['Barani Infratech & Construction'],
      descLines: ['Infrastructure, engineering and construction', 'solutions.'],
      alt: 'Engineers in hard hats reviewing plans at a construction site',
      ui: { h: 216, imgTop: 10, imgH: 121, titleTop: 14.6, descGap: 6, titleAlign: 'center' },
    },
    {
      key: 'bsquare',
      titleLines: ['B Square Renewable Energy', 'Private Limited'],
      descLines: ['Renewable energy development and solutions.'],
      alt: 'Aerial view of a large solar farm',
      ui: { h: 211, imgTop: 15, imgH: 122, titleTop: 12, descGap: 3, titleAlign: 'left' },
    },
    {
      key: 'security',
      titleLines: ['Barani Security Services'],
      descLines: ['Security services and protection solutions.'],
      alt: 'Security guards in uniform at an industrial site',
      ui: { h: 216, imgTop: 10, imgH: 131, titleTop: 21, descGap: 7, titleAlign: 'center' },
    },
    {
      key: 'ecotwist',
      titleLines: ['Ecotwist Renewable Energy', 'Private Limited'],
      descLines: ['Renewable energy and sustainable development.'],
      alt: 'Solar panels across green fields',
      ui: { h: 216, imgTop: 10, imgH: 121, titleTop: 14, descGap: 4, titleAlign: 'left' },
    },
  ],
};

// "Our Team": heading, tagline, paragraph (UI's exact lines) and the team photo.
export const FOUNDER_TEAM = {
  title: 'Our Team',
  tagline: 'United by Purpose. Driven by Excellence.',
  lines: [
    'Our dedicated team works together with a shared',
    'commitment to quality, innovation and excellence,',
    'supporting every project and business operation.',
  ],
  alt: 'The Barani Group team gathered in front of a yellow building during an Independence Day celebration',
};