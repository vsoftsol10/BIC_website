// Text for the Solution page. Edit the wording here only (page layout lives in components/solution/).
// SEO title / description / keywords for this page are in data/seo.js ('/solution').
// `alt` texts are plain, honest descriptions of each photo: screen readers and Google Images use them.

export const SOLUTION_HERO = {
  eyebrow: 'Our Solution',
  title: 'Power, land and infrastructure delivered as one solution',
  text:
    'Barani Group plans, builds and runs renewable energy and infrastructure projects for developers, industries and landowners, so you deal with one accountable team from site to switch-on',
  alt: 'Solar panels, wind turbines, a transmission tower and a hydro power station',
};

export const SOLUTION_PATHS = {
  title: 'Tell Us What You Need To Solve',
  subtitle: 'Start From Your Goal. Each Path Leads To The Division That Handles It.',
  cards: [
    {
      to: '/business/land',
      title: 'I have land',
      text: 'Turn it into a power project with site, approvals and development support',
    },
    {
      to: '/business/rooftop',
      title: 'I run a factory or business',
      text: 'Cut power bills with rooftop solar sized to your load.',
    },
    {
      to: '/business/solar-epc',
      title: 'I develop or own plants',
      text: 'Get EPC delivery and long-term O&M that keeps output high.',
    },
    {
      to: '/business/transmission',
      title: 'I need grid connection',
      text: 'Transmission lines, substations and civil works built to schedule.',
    },
  ],
};

export const SOLUTION_FEATURES = [
  {
    id: 'solar-ipp',
    imageSide: 'left',
    label: 'Solar IPP',
    title: 'We Own the Plant and Sell You the Power',
    bullets: [
      'Utilities and distribution companies that need renewable capacity.',
      'Industrial and commercial users who want power at a stable, agreed rate.',
      'One group handles land, construction and operation, so output and uptime stay accountable to us.',
    ],
    alt: 'Solar farm with rows of panels, a substation transformer and an access road',
  },
  {
    id: 'land-promotion',
    imageSide: 'right',
    label: 'Real Estate And Land Promotion',
    title: 'We Source the Land and Connect You to the Right Buyers',
    bullets: [
      'Land sourcing and title verification before any commitment',
      'Land promotion and sale support for landowners',
      'Ready land for the group’s own solar, wind and infrastructure projects',
    ],
    alt: 'Developed land plots with internal roads and street lights',
  },
];
