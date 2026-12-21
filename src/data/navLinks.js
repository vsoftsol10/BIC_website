// // Top navbar. Items with `children` open a hover dropdown; `type: 'business'` is the two-level menu.
// export const navItems = [
//   { label: 'Home', to: '/' },
//   {
//     label: 'About us',
//     children: [
//       { label: 'Company Overview', to: '/about', desc: 'Who we are and what we do' },
//       { label: 'Founder & Leadership', to: '/founder', desc: 'The people behind Barani Group' },
//     ],
//   },
//   { label: 'Business', type: 'business' },
//   { label: 'Solution', to: '/solution' },
//   { label: 'Contact', to: '/contact' },
//   {
//     label: 'Project',
//     children: [
//       { label: 'Wind', to: '/wind-projects', desc: 'Our wind power project portfolio' },
//       { label: 'Solar', to: '/solar-projects', desc: 'Our solar power project portfolio' },
//     ],
//   },
//   { label: 'Career', to: '/career' },
//   { label: 'Blogs', to: '/blog' },
// ];

// // Business menu: every company with its options, all shown together when the menu opens. `badge` is the short
// // text in the small square next to the company name. Simple dropdowns use `desc` as the small line under a link.
// // Several options point to the same page in the prototype; confirm with TL.
// export const businessMenu = [
//   {
//     name: 'BIC',
//     badge: 'BIC',
//     full: 'Barani Infratech & Construction',
//     items: [
//       { label: 'Land Development', to: '/business/land' },
//       { label: 'Wind Energy', to: '/business/wind' },
//       { label: 'Solar Energy', to: '/business/solar-epc' },
//       { label: 'Infrastructure & Construction', to: '/business/transmission' },
//     ],
//   },
//   {
//     name: 'B Square',
//     badge: 'B²',
//     full: 'B Square Renewable Energy',
//     items: [
//       { label: 'Solar Energy', to: '/business/solar-epc' },
//       { label: 'Renewable Energy Solutions', to: '/business/hybrid' },
//       { label: 'Project Development', to: '/business/land' },
//       { label: 'Rooftop Solar', to: '/business/rooftop' },
//       { label: 'Operations & Maintenance', to: '/business/om' },
//     ],
//   },
//   {
//     name: 'BSS',
//     badge: 'BSS',
//     full: 'Barani Security Services',
//     items: [
//       { label: 'Security Services', to: '/business/security' },
//       { label: 'Industrial Security', to: '/business/security' },
//       { label: 'Facility Protection', to: '/business/security' },
//     ],
//   },
//   {
//     name: 'Ecotwist',
//     badge: 'ECO',
//     full: 'Ecotwist Renewable Energy',
//     items: [
//       { label: 'Transmission', to: '/business/transmission' },
//       { label: 'Power Infrastructure', to: '/business/transmission' },
//       { label: 'Renewable Energy Infrastructure', to: '/business/hybrid' },
//     ],
//   },
// ];

// export const footerLinks = {
//   explore: [
//     { label: 'Home', to: '/' },
//     { label: 'About Us', to: '/about' },
//     { label: 'Business', to: '/business' },
//     { label: 'Contact', to: '/contact' },
//   ],
//   legal: [
//     { label: 'Privacy Policy', to: '/privacy' },
//     { label: 'Terms & Conditions', to: '/terms' },
//   ],
//   locations: [
//     { label: 'Kayathar', to: '/contact' },
//     { label: 'Chennai', to: '/contact' },
//     { label: 'Thoothukudi', to: '/contact' },
//   ],
// };

// Top navbar. Items with `children` open a hover dropdown; `type: 'business'` is the two-level menu.
export const navItems = [
  { label: 'Home', to: '/' },
  {
    label: 'About us',
    children: [
      { label: 'Company Overview', to: '/about', desc: 'Who we are and what we do' },
      { label: 'Founder & Leadership', to: '/founder', desc: 'The people behind Barani Group' },
    ],
  },
  { label: 'Business', type: 'business' },
  { label: 'Solution', to: '/solution' },
  { label: 'Contact', to: '/contact' },
  {
    label: 'Project',
    children: [
      { label: 'Wind', to: '/wind-projects', desc: 'Our wind power project portfolio' },
      { label: 'Solar', to: '/solar-projects', desc: 'Our solar power project portfolio' },
    ],
  },
  { label: 'Career', to: '/career' },
  { label: 'Blogs', to: '/blog' },
];

// Business menu: every company with its options, all shown together when the menu opens. `badge` is the short
// text in the small square next to the company name. Simple dropdowns use `desc` as the small line under a link.
// Several options point to the same page in the prototype; confirm with TL.
export const businessMenu = [
  {
    name: 'BIC',
    badge: 'BIC',
    full: 'Barani Infratech & Construction',
    items: [
      { label: 'Land Development', to: '/business/land' },
      { label: 'Wind Energy', to: '/business/wind' },
      { label: 'Solar Energy', to: '/business/solar-epc' },
      { label: 'Infrastructure & Construction', to: '/business/transmission' },
    ],
  },
  {
    name: 'B Square',
    badge: 'B²',
    full: 'B Square Renewable Energy',
    items: [
      { label: 'Solar Energy', to: '/business/solar-epc' },
      { label: 'Renewable Energy Solutions', to: '/business/hybrid' },
      { label: 'Project Development', to: '/business/land' },
      { label: 'Rooftop Solar', to: '/business/rooftop' },
      { label: 'Operations & Maintenance', to: '/business/om' },
    ],
  },
  {
    name: 'BSS',
    badge: 'BSS',
    full: 'Barani Security Services',
    items: [
      { label: 'Security Services', to: '/business/security' },
    ],
  },
  {
    name: 'Ecotwist',
    badge: 'ECO',
    full: 'Ecotwist Renewable Energy',
    items: [
      { label: 'Transmission', to: '/business/transmission' },
      { label: 'Renewable Energy Infrastructure', to: '/business/hybrid' },
    ],
  },
];

export const footerLinks = {
  explore: [
    { label: 'Home', to: '/' },
    { label: 'About Us', to: '/about' },
    { label: 'Business', to: '/business/land' },
    { label: 'Contact', to: '/contact' },
  ],
  legal: [
    { label: 'Privacy Policy', to: '/privacy' },
    { label: 'Terms & Conditions', to: '/terms' },
  ],
  locations: [
    { label: 'Kayathar', to: '/contact' },
    { label: 'Chennai', to: '/contact' },
    { label: 'Thoothukudi', to: '/contact' },
  ],
};