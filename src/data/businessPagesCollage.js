// NOTE: this is the "collage" version of the business page content (three photos assembled in code, `hero.images`,
// `features`). It is read by components/business/BusinessPage.jsx and RooftopPage.jsx, and by data/seo.js.
// The other design (one ready-made hero picture, `hero.alt`, `service.blocks`) is in data/businessPages.js.
// Page content for the business pages, one entry per slug from data/businessServices.js.
// Only a slug that has an entry here gets the full page; the others still show the "TODO" placeholder
// until their content is added here (same layout, so adding a page is just adding data + photos).
// Photos live in src/assets/images/business/<slug>/ and are named in `image` below (without .webp).
// SEO title / description / keywords for each page are in data/seo.js ('/business/<slug>').
// `softText: true` gives the lists and the intro line the grey, medium-weight text the Land design uses (the others use black).
// `side` is the side the photo sits on at desktop width; on phones and tablets the photo always comes first.
//
// 'solar-epc' is the page behind both "Solar Energy" menu items (BIC and B Square);
// 'rooftop' is behind "Rooftop Solar" (B Square) and has its own layout (`kind: 'rooftop'`: service cards + residential list);
// 'security' is behind "Security Services", "Industrial Security" and "Facility Protection" (BSS);
// 'land' is behind "Project Development" (B Square) and "Land Development" (BIC);
// 'hybrid' is behind "Renewable Energy Solutions" (B Square) and "Renewable Energy Infrastructure" (Ecotwist).

export const BUSINESS_PAGES_COLLAGE = {
  'solar-epc': {
    hero: {
      title: 'Solar EPC – Engineering, Procurement & Construction',
      lines: [
        'Complete Solar Solutions Designed for Every Project Need.',
        'From Engineering and Procurement to Seamless Project Execution.',
      ],
      // collage: big slanted photo on the left, two stacked photos on the right
      images: [
        { image: 'hero-1', alt: 'Aerial view of a large utility-scale solar power plant on open land' },
        { image: 'hero-2', alt: 'Crews and machinery installing solar panel structures on a project site' },
        { image: 'hero-3', alt: 'Solar panel rows next to a power substation at a solar plant' },
      ],
    },
    intro: {
      title: 'Our Service',
      text: 'Delivering end-to-end solar solutions through engineering, procurement and construction.',
    },
    features: [
      {
        id: 'planning',
        side: 'left',
        title: 'Project Planning & Engineering',
        image: 'planning',
        alt: 'Three engineers in helmets and safety vests reviewing solar plant drawings on a tablet',
        bullets: [
          'Technical feasibility studies and project assessment.',
          'Solar plant layout planning and engineering design.',
          'DC and AC system design.',
          'Module configuration and string design.',
          'Inverter selection and sizing.',
          'Electrical single-line diagrams (SLD).',
          'Detailed engineering and technical documentation.',
          'Project scheduling and execution planning.',
        ],
      },
      {
        id: 'procurement',
        side: 'right',
        title: 'Procurement & Supply',
        image: 'procurement',
        alt: 'Engineers checking a delivery of solar modules and cable drums from a truck at a solar site',
        bullets: [
          'Solar PV modules.',
          'String and central inverters.',
          'Module Mounting Structures (MMS).',
          'DC and AC cables.',
          'Transformers and electrical equipment.',
          'HT and LT panels.',
          'Protection systems and electrical accessories.',
          'Earthing and lightning protection materials.',
        ],
      },
      {
        id: 'civil',
        side: 'left',
        title: 'Civil & Structural Works',
        image: 'civil',
        alt: 'Workers tying reinforcement steel for a foundation while an engineer checks plans at a solar site',
        bullets: [
          'Site development and land grading.',
          'Solar module foundation and pile installation.',
          'MMS structure erection.',
          'Inverter and transformer foundations.',
          'Main Control Room (MCR) building construction.',
          'Internal roads and drainage.',
          'Compound walls and fencing.',
        ],
      },
      {
        id: 'electrical',
        side: 'right',
        title: 'Electrical Installation',
        image: 'electrical',
        alt: 'Two electricians wiring an electrical panel at a solar power plant',
        bullets: [
          'Solar module installation.',
          'DC cable laying and termination.',
          'Inverter installation.',
          'AC electrical infrastructure.',
          'Transformer installation.',
          'HT and LT cable installation.',
          'Earthing and lightning protection.',
          'Electrical testing and commissioning',
        ],
      },
      {
        id: 'evacuation',
        side: 'left',
        title: 'Power Evacuation Infrastructure',
        image: 'evacuation',
        alt: 'Transmission towers and a substation beside a solar plant at sunset',
        bullets: [
          '33kV transmission line infrastructure.',
          'Pooling substation development.',
          'Transformer and switchyard installation.',
          'Grid connectivity infrastructure.',
          'Transmission line erection and stringing.',
        ],
      },
    ],
  },

  rooftop: {
    kind: 'rooftop',
    hero: {
      title: 'Industrial & Residential Rooftop Solar Solutions',
      lines: ['Efficient rooftop solar solutions for homes and industries.'],
      collage: { left: 474, right: 337, slant: 35.3 },
      images: [
        { image: 'hero-1', alt: 'Solar panels on the roof of a large industrial building' },
        { image: 'hero-2', alt: 'Aerial view of a warehouse roof covered with solar panels' },
        { image: 'hero-3', alt: 'Tiled house roof with solar panels surrounded by greenery' },
      ],
    },
    industrial: {
      title: 'Industrial Rooftop Solar',
      text: 'One partner from first survey to long-term operation.',
      cards: [
        { icon: 'clipboard', title: 'Consultancy & Feasibility', text: 'Expert guidance and feasibility assessment for your solar project.' },
        { icon: 'compass', title: 'Engineering & Design', text: 'Customized solar system design for optimal performance.' },
        { icon: 'wrench', title: 'Procurement & Installation', text: 'Quality solar equipment supply and professional installation.' },
        { icon: 'plug', title: 'Grid Connectivity & Commissioning', text: 'Seamless grid integration, testing and system commissioning.' },
        { icon: 'gear', title: 'Operation & Maintenance', text: 'Reliable maintenance for long-term solar system performance.' },
      ],
    },
    residential: {
      title: 'Residential Rooftop Solar',
      text: 'Affordable and efficient rooftop solar solutions for sustainable home energy',
      image: 'residential',
      alt: 'Home with a tiled roof and solar panels glowing in the evening sun',
      bullets: [
        'Customer consultation and electricity bill assessment.',
        'Rooftop area and shadow analysis.',
        'Solar system capacity recommendation.',
        '1 kW, 2 kW, 3 kW and higher-capacity systems.',
        'On-grid rooftop solar installations.',
        'Hybrid and battery-supported systems.',
        'Solar module and inverter installation.',
        'Electrical connections and safety arrangements.',
        'Net metering application assistance, wherever applicable.',
        'Testing, commissioning and maintenance.',
      ],
    },
  },

  security: {
    softText: true,
    hero: {
      title: 'Security Services',
      lines: ['Protecting people, assets, and infrastructure with reliable security solutions.'],
      collage: { left: 468, right: 334, slant: 34.8 },
      images: [
        { image: 'hero-1', alt: 'Security guard standing beside rows of solar panels on a solar plant' },
        { image: 'hero-2', alt: 'Uniformed security guards on duty at an industrial plant' },
        { image: 'hero-3', alt: 'Security officer watching CCTV monitors in a control room' },
      ],
    },
    intro: {
      title: 'Our Service',
      text: 'Delivering security solutions to protect project sites, facilities and valuable assets.',
    },
    features: [
      {
        id: 'industrial',
        side: 'left',
        title: 'Industrial & Infrastructure Security',
        image: 'industrial',
        alt: 'Security guard with a radio at the gate of an industrial plant with CCTV cameras and a guard cabin',
        // DRAFT: the prototype repeated the Land page's list here. These points are a suggested replacement,
        // please confirm or edit them with the client.
        bullets: [
          'Security for industrial plants, factories and warehouses.',
          'Protection of infrastructure and project sites.',
          'Gate and entry point security.',
          'Perimeter patrolling and surveillance.',
          'CCTV and control room monitoring coordination.',
          'Security of buildings, utilities and equipment yards.',
          'Round-the-clock guarding for sensitive areas.',
        ],
      },
      {
        id: 'manpower',
        side: 'right',
        title: 'Security Manpower Deployment',
        image: 'manpower',
        alt: 'Two security guards in uniform walking towards the gate of an industrial and solar site',
        bullets: [
          'Security Guards.',
          'Security Supervisors.',
          'Security Officers.',
          'Site Security In-charge.',
          'Shift-based security personnel.',
          'Day and night security deployment.',
        ],
      },
      {
        id: 'operations',
        side: 'left',
        title: 'Security Operations',
        image: 'operations',
        alt: 'Security operator monitoring site cameras on multiple screens in a security operations room',
        bullets: [
          'Entry and exit access control.',
          'Visitor management.',
          'Vehicle movement monitoring.',
          'Material movement verification.',
          'Asset protection.',
          'Perimeter security.',
          'Routine security patrols.',
          'Incident reporting and escalation',
        ],
      },
      {
        id: 'management',
        side: 'right',
        title: 'Site Security Management',
        image: 'management',
        alt: 'Security supervisor with a radio at a desk of monitors showing live site camera views',
        bullets: [
          'Security deployment planning.',
          'Duty roster preparation.',
          'Attendance and shift monitoring.',
          'Security supervision.',
          'Daily occurrence reporting.',
          'Coordination with client representatives.',
          'Emergency response coordination.',
        ],
      },
      {
        id: 'renewable',
        side: 'left',
        title: 'Renewable Energy Project Security',
        image: 'renewable',
        alt: 'Security guard with a radio beside a fenced solar and wind project with a patrol vehicle',
        bullets: [
          'Specialized security support for solar and wind power projects, including:',
          'Solar module and inverter protection.',
          'Transformer and electrical equipment protection.',
          'Cable and material storage security.',
          'Site perimeter monitoring.',
          'Construction material protection.',
          'Access control at project locations.',
        ],
      },
    ],
  },

  land: {
    softText: true,
    hero: {
      title: 'Land & Project Development',
      lines: ['Strategic land acquisition, development and infrastructure planning for large-scale renewable energy projects.'],
      collage: { left: 481, right: 321, slant: 34.7 },
      images: [
        { image: 'hero-1', alt: 'Engineers in helmets and safety vests reviewing site plans on open land with survey vehicles' },
        { image: 'hero-2', alt: 'Aerial view of a solar plant under construction on cleared land near the coast' },
        { image: 'hero-3', alt: 'Two surveyors with a tablet and survey equipment near high-voltage transmission towers' },
      ],
    },
    intro: {
      title: 'Our Service',
      text: 'Identifying, acquiring and preparing land for renewable energy and infrastructure projects.',
    },
    features: [
      {
        id: 'land',
        side: 'left',
        title: 'Land & Project Development',
        image: 'land',
        alt: 'Surveyor in a helmet and safety vest using a total station on open farmland',
        bullets: [
          'Identification of suitable land parcels.',
          'Preliminary land feasibility assessment.',
          'Land extent verification.',
          'Survey number identification.',
          'Field inspection and boundary verification.',
          'Landowner identification.',
          'Site mapping and documentation',
        ],
      },
      {
        id: 'aggregation',
        side: 'right',
        title: 'Land Aggregation & Procurement',
        image: 'aggregation',
        alt: 'Aerial view of green agricultural land parcels with trees and field boundaries',
        bullets: [
          'Coordination with individual landowners.',
          'Negotiation and purchase facilitation.',
          'Large-scale land aggregation.',
          'Land purchase agreements.',
          'Advance payment coordination.',
          'Landowner documentation collection.',
          'Consolidation of multiple land parcels.',
        ],
      },
      {
        id: 'legal',
        side: 'left',
        title: 'Legal & Documentation Support',
        image: 'legal',
        alt: 'Brass scales of justice with rolled plans and a pen on a desk',
        bullets: [
          'Collection of title documents.',
          'Parent document verification coordination.',
          'Patta and Chitta documentation.',
          'Encumbrance Certificate (EC) coordination.',
          'Survey and subdivision documentation.',
          'Legal due diligence coordination.',
          'Sale deed preparation and registration facilitation.',
        ],
      },
      {
        id: 'statutory',
        side: 'right',
        title: 'Statutory & Liaison Services',
        image: 'statutory',
        alt: 'Government office building with the Indian flag flying above it',
        bullets: [
          'Registration department coordination.',
          'Revenue department coordination.',
          'Government office liaison.',
          'Patta transfer coordination.',
          'Land conversion and approval coordination, wherever applicable.',
          'Documentation and statutory follow-up.',
        ],
      },
      {
        id: 'renewable',
        side: 'left',
        title: 'Renewable Energy Project Development',
        image: 'renewable',
        alt: 'Wind turbines rising above rows of solar panels under a blue sky',
        bullets: [
          'Solar project land identification.',
          'Wind project land facilitation.',
          'Hybrid project land aggregation.',
          'Project site development coordination.',
          'Access road facilitation.',
          'Transmission corridor and right-of-way coordination.',
          'Project infrastructure planning support.',
        ],
      },
    ],
  },

  hybrid: {
    hero: {
      title: 'Hybrid Renewable Energy Solutions',
      lines: ['Integrated solar and wind energy solutions for efficient and sustainable power generation.'],
      // size of the left and right parts of the collage and the slant of the big photo's left edge (percent)
      collage: { left: 481, right: 326, slant: 34.3 },
      images: [
        { image: 'hero-1', alt: 'Wind turbines on green hills against a blue and orange sunset sky' },
        { image: 'hero-2', alt: 'Workers laying reinforcement for a wind turbine foundation at a project site' },
        { image: 'hero-3', alt: 'A wind turbine and substation in open green farmland' },
      ],
    },
    intro: {
      title: 'Our Service',
      text: 'Combining solar and wind capabilities to support integrated renewable energy projects.',
    },
    features: [
      {
        id: 'development',
        side: 'left',
        title: 'Hybrid Project Development',
        image: 'development',
        alt: 'Solar panels, wind turbines and battery containers together on a hybrid renewable energy site at sunset',
        bullets: [
          'Identification of suitable project locations.',
          'Land identification and aggregation.',
          'Preliminary project feasibility assessment.',
          'Solar and wind resource assessment coordination.',
          'Project planning and development support.',
          'Regulatory and liaison coordination.',
        ],
      },
      {
        id: 'integration',
        side: 'right',
        title: 'Solar-Wind Integration',
        image: 'integration',
        alt: 'Solar panels in front of wind turbines and battery storage units on a hybrid plant',
        bullets: [
          'Solar PV system integration.',
          'Wind energy system integration.',
          'Hybrid plant layout and infrastructure planning.',
          'Electrical system coordination.',
          'Generation integration planning.',
          'Grid connectivity infrastructure',
        ],
      },
      {
        id: 'bess',
        side: 'left',
        title: 'Battery Energy Storage Systems (BESS)',
        image: 'bess',
        alt: 'Engineer with a tablet beside battery energy storage containers at a renewable energy site',
        bullets: [
          'Battery storage project development support.',
          'BESS infrastructure planning.',
          'Battery installation coordination.',
          'Power conversion system integration.',
          'Electrical infrastructure and grid integration.',
          'Energy storage system commissioning support.',
        ],
      },
      {
        id: 'electrical',
        side: 'right',
        title: 'Electrical & Transmission Infrastructure',
        image: 'electrical',
        alt: 'Substation equipment and transmission towers at sunset',
        bullets: [
          'Pooling substation development.',
          'Transformer and switchyard installation.',
          'HT and LT electrical infrastructure.',
          'Transmission line development.',
          'Power evacuation systems.',
          'Grid interconnection facilities.',
        ],
      },
      {
        id: 'epc',
        side: 'left',
        title: 'EPC & Project Execution',
        image: 'epc',
        alt: 'Two engineers reviewing plans while a crane and crew build solar structures near wind turbines',
        bullets: [
          'Engineering and technical coordination.',
          'Procurement coordination.',
          'Civil and electrical infrastructure.',
          'Installation and construction management.',
          'Testing and commissioning coordination.',
          'Operations and maintenance support.',
        ],
      },
    ],
  },
};